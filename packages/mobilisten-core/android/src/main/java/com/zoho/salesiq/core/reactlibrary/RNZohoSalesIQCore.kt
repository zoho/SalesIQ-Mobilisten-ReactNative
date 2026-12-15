package com.zoho.salesiq.core.reactlibrary

import android.app.Activity
import android.app.Application
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.os.Handler
import android.os.Looper
import android.util.Log
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap
import com.facebook.react.bridge.WritableNativeArray
import com.facebook.react.bridge.WritableNativeMap
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import com.zoho.livechat.android.SIQDepartment
import com.zoho.livechat.android.modules.common.ui.result.entities.SalesIQResult
import com.zoho.livechat.android.modules.conversations.models.SalesIQConversation
import com.zoho.livechat.android.modules.conversations.models.CommunicationMode
import com.zoho.salesiq.core.modules.conversations.models.SalesIQConversationAttributes
import com.zoho.salesiq.mobilisten.core.enums.ResultType

class RNZohoSalesIQCore private constructor(reactContext: ReactApplicationContext) {
    private val currentActivity: Activity?
        get() = reactContext!!.currentActivity

    val constants: MutableMap<String, Any>
        get() {
            val constants: MutableMap<String, Any> = HashMap()
            return constants
        }

    private val application: Application?
        get() {
            val activity = currentActivity
            return if (activity != null) activity.application else (if (reactContext != null) (if (reactContext!!.applicationContext is Application) reactContext!!.applicationContext as Application else null) else null)
        }

    @ReactMethod
    fun sendEvent(event: String, objects: ReadableArray) {
        HANDLER.post {
            when (event) {

            }
        }
    }

    private fun getStyleResourceId(id: String): Int {
        var resourceId = 0
        reactContext?.applicationContext?.let {
            resourceId = it.resources.getIdentifier(
                id, "style", it.packageName
            )
        }
        return resourceId
    }

    private fun getDrawableResourceId(drawableName: String?): Int {
        var resourceId = 0
        reactContext?.applicationContext?.let {
            resourceId = it.resources.getIdentifier(
                drawableName, "drawable", it.packageName
            )
        }
        return resourceId
    }

    init {
        Companion.reactContext = reactContext
    }

    object Bitmap {

        fun convertToBitmap(drawable: Drawable): android.graphics.Bitmap {
            if (drawable is BitmapDrawable) {
                if (drawable.bitmap != null) {
                    return drawable.bitmap
                }
            }

            val bitmap = if (drawable.intrinsicWidth <= 0 || drawable.intrinsicHeight <= 0) {
                android.graphics.Bitmap.createBitmap(1, 1, android.graphics.Bitmap.Config.ARGB_8888)
            } else {
                android.graphics.Bitmap.createBitmap(
                    drawable.intrinsicWidth,
                    drawable.intrinsicHeight,
                    android.graphics.Bitmap.Config.ARGB_8888
                )
            }

            val canvas = Canvas(bitmap)
            drawable.setBounds(0, 0, canvas.width, canvas.height)
            drawable.draw(canvas)
            return bitmap
        }
    }

    companion object {

        private const val TAG = "RNZohoSalesIQCore" // No I18N

        internal val gson by lazy { Gson() }

        private var reactContext: ReactApplicationContext? = null

        private val HANDLER = Handler(Looper.getMainLooper())

        var sharedInstance: RNZohoSalesIQCore? = null

        fun setInstance(reactContext: ReactApplicationContext) {
            if (sharedInstance == null) {
                synchronized(RNZohoSalesIQCore::class.java) { // Thread-safe initialization
                    if (sharedInstance == null) {
                        sharedInstance = RNZohoSalesIQCore(reactContext)
                    }
                }
            }
        }

        fun getConversationAttributes(map: ReadableMap?): SalesIQConversationAttributes? {
            if (map == null) return null
            return SalesIQConversationAttributes.Builder().apply {
                (map.getString("name"))?.let { setName(it) }
                (map.getString("additionalInfo"))?.let { setAdditionalInfo(it) }
                map.getString("displayPicture")?.let { setDisplayPicture(it) }
                map.getArray("departments")?.let { deptArray ->
                    (0 until deptArray.size()).mapNotNull { deptArray.getMap(it) }
                        .map { departmentMap ->
                            SIQDepartment(
                                id = departmentMap.getString("id"),
                                name = departmentMap.getString("name"),
                                // communicationMode arrives as the String enum name ("CHAT" / "CALL" /
                                // "CHAT_AND_CALL") — matching iOS and getDepartments() — so resolve it by
                                // name. (Previously read as an Int ordinal via getInt, which broke JS callers.)
                                communicationMode = departmentMap.getString("communicationMode")?.let { modeName ->
                                    CommunicationMode.entries.find { it.name == modeName }
                                }
                            )
                        }
                }?.let { setDepartments(it) }
            }.build()
        }

//        fun getConversationAttributes(departmentName: String?, secretFields: ReadableMap?): SalesIQConversationAttributes {
//            return SalesIQConversationAttributes.Builder().apply {
//                departmentName?.let {
//                    val dept = SIQDepartment(
//                        id = null,
//                        name = it,
//                        communicationMode = CommunicationMode.CHAT)
//                    setDepartments(listOf(dept))
//                }
//                secretFields.let { secretFields ->
//                        secretFields?.toMap()?.mapValues { (_, value) ->
//                            value?.toString() ?: ""
//                        }?.let {
//                            setCustomSecretFields(it)
//                        }
//                }
//            }.build()
//        }

        fun ReadableMap?.toMap(): Map<String, Any?>? {
            if (this == null) {
                return null
            }
            var map: Map<String, Any?>? = null
            try {
                val mapType = object : TypeToken<HashMap<String, Any?>>() {}.type
                map = gson.fromJson<Map<String, Any?>>(gson.toJson(this.toHashMap()), mapType)
            } catch (ignored: Exception) {
                Log.e(TAG, "Error converting ReadableMap to Map: ${ignored.message}") // No I18N
            }
            return map
        }

        @JvmStatic
        fun <T> SalesIQResult<T>.sendPromise(
            promise: Promise?,
            resultType: ResultType = ResultType.DirectValue,
        ) {
            promise?.let {
                if (isSuccess && data != null) {
                    val output = when (resultType) {
                        ResultType.ListMap -> {
                            data.toWritableArray()
                        }

                        ResultType.Map -> {
                            data.toWritableMap()
                        }

                        else -> {
                            data
                        }
                    }
                    it.resolve(output)
                } else {
                    it.reject(error?.code?.toString() ?: "UNKNOWN_ERROR", error?.message, null)
                }
            }
        }

        @JvmStatic
        fun <T> SalesIQResult<T>.sendPromise(
            promise: Promise?,
            value: Any?,
        ) {
            promise?.let {
                if (isSuccess && data != null) {
                    it.resolve(value)
                } else {
                    it.reject(error?.code?.toString() ?: "UNKNOWN_ERROR", error?.message, null)
                }
            }
        }

        // Builds a WritableNativeMap from a plain Kotlin map using only the stable
        // WritableNativeMap.putX / WritableNativeArray.pushX instance APIs, so it does
        // not depend on the version-fragile Arguments.makeNativeMap factory (whose
        // signature changed when react-android migrated from Java to Kotlin).
        private fun Map<String, Any?>?.toWritableNativeMap(): WritableNativeMap {
            val result = WritableNativeMap()
            this?.forEach { (rawKey, value) ->
                val key = convertToCamelCase(rawKey)
                when (value) {
                    null -> result.putNull(key)
                    is String -> result.putString(key, value)
                    is Boolean -> result.putBoolean(key, value)
                    is Int -> result.putInt(key, value)
                    is Number -> result.putDouble(key, value.toDouble())
                    is Map<*, *> -> {
                        @Suppress("UNCHECKED_CAST")
                        result.putMap(key, (value as Map<String, Any?>).toWritableNativeMap())
                    }
                    is List<*> -> result.putArray(key, value.toWritableNativeArray())
                    // unsupported types are skipped, matching the entryIterator loop's fall-through
                }
            }
            return result
        }

        private fun List<*>?.toWritableNativeArray(): WritableNativeArray {
            val result = WritableNativeArray()
            this?.forEach { value ->
                when (value) {
                    null -> result.pushNull()
                    is String -> result.pushString(value)
                    is Boolean -> result.pushBoolean(value)
                    is Int -> result.pushInt(value)
                    is Number -> result.pushDouble(value.toDouble())
                    is Map<*, *> -> {
                        @Suppress("UNCHECKED_CAST")
                        result.pushMap((value as Map<String, Any?>).toWritableNativeMap())
                    }
                    is List<*> -> result.pushArray(value.toWritableNativeArray())
                }
            }
            return result
        }

        fun Any?.toWritableMap(): WritableMap {
            if (this == null) {
                return WritableNativeMap()
            }
            if (this !is ReadableMap) {
                val mapType = object : TypeToken<Map<String, Any?>?>() {}.type
                val map: Map<String, Any?>? = gson.fromJson(gson.toJson(this), mapType)
                return map.toWritableNativeMap()
            }
            val writableNativeMap = WritableNativeMap()
            val readableMap: ReadableMap = this
            val it = (readableMap).entryIterator
            while (it.hasNext()) {
                val entry = it.next()
                val key = convertToCamelCase(entry.key)
                val value = entry.value
                if (value == null) {
                    writableNativeMap.putNull(key)
                } else if (value is ReadableArray) {
                    writableNativeMap.putArray(key, value)
                } else if (value is String) {
                    writableNativeMap.putString(key, value)
                } else if (value is Number) {
                    if (value is Int) {
                        writableNativeMap.putInt(key, value)
                    } else {
                        writableNativeMap.putDouble(key, value.toDouble())
                    }
                } else if (value is Boolean) {
                    writableNativeMap.putBoolean(key, value)
                } else if (value is ReadableMap) {
                    writableNativeMap.putMap(key, value.toWritableMap())
                }
            }
            return writableNativeMap
        }

        fun Any?.toWritableArray(): WritableArray {
            if (this == null) {
                return WritableNativeArray()
            }
            val finalWritableNativeArray = WritableNativeArray()

            val listType = object : TypeToken<List<Map<String, Any?>?>?>() {}.type
            runCatching {
                val mapList: List<Map<String, Any?>?>? = gson.fromJson(gson.toJson(this), listType)
                mapList?.forEach { element ->
                    finalWritableNativeArray.pushMap(element.toWritableNativeMap())
                }
            }
            return finalWritableNativeArray
        }

        fun List<WritableMap?>?.toWritableArray(): WritableArray {
            if (this == null) {
                return WritableNativeArray()
            }
            val finalWritableNativeArray = WritableNativeArray()
            runCatching {
                forEach {
                    finalWritableNativeArray.pushMap(it)
                }
            }
            return finalWritableNativeArray
        }

        fun SalesIQConversation?.toSalesIQConversationMap() = this.toWritableMap().apply {
            when (this@toSalesIQConversationMap) {
                is SalesIQConversation.Call -> {
                    putString("type", "call") // No I18N
                }

                is SalesIQConversation.Chat -> {
                    putString("type", "chat") // No I18N
                    val lastSalesIQMessage = getMap("lastSalesIQMessage") // No I18N
                    val lastMessageMap = lastSalesIQMessage?.toHashMap()
                    lastMessageMap?.let {
                        it["senderId"] =
                            this@toSalesIQConversationMap.lastSalesIQMessage?.senderId // No I18N
                        it["status"] = when (this@toSalesIQConversationMap.lastSalesIQMessage?.status) {
                            SalesIQConversation.Chat.SalesIQMessage.Status.Sending -> "SENDING" // No I18N
                            SalesIQConversation.Chat.SalesIQMessage.Status.Uploading -> "UPLOADING" // No I18N
                            SalesIQConversation.Chat.SalesIQMessage.Status.Sent -> "SENT" // No I18N
                            SalesIQConversation.Chat.SalesIQMessage.Status.Failure -> "FAILED" // No I18N
                            null -> null
                        }
                        putMap("lastSalesIQMessage", it.toWritableMap()) // No I18N
                    }
                }

                else -> {
                    putString("type", "unknown") // No I18N
                }
            }
        }

        fun List<SalesIQConversation>?.toSalesIQConversationWritableArray(): WritableArray {
            return this?.map { conversation ->
                conversation.toSalesIQConversationMap()
            }.toWritableArray()
        }

        internal fun convertToCamelCase(input: String?): String {
            val camelCase = StringBuilder(30)
            var capitalizeNext = false

            if (input != null) {
                for (c in input.toCharArray()) {
                    if (c == '_') {
                        capitalizeNext = true
                    } else {
                        camelCase.append(if (capitalizeNext) c.uppercaseChar() else c)
                        capitalizeNext = false
                    }
                }
            }

            return camelCase.toString()
        }

        fun getErrorMap(code: Int, message: String?): WritableMap {
            val errorMap: WritableMap = WritableNativeMap()
            errorMap.putInt("code", code)
            errorMap.putString("message", message)
            return errorMap
        }

        fun getEventEmitterObjectWithMap(eventName: String?, body: ReadableMap?): WritableMap? {
            return runCatching {
                val eventEmitterObject: WritableMap = WritableNativeMap()
                eventEmitterObject.putString("event", eventName) // No I18N
                eventEmitterObject.putMap("body", body) // No I18N
                return eventEmitterObject
            }.getOrNull()
        }
    }
}