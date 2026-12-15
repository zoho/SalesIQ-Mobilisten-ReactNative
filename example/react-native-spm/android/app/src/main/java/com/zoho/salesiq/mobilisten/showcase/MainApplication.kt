package com.zoho.salesiq.mobilisten.showcase

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

import com.zohosalesiq.reactlibrary.RNZohoSalesIQ

class MainApplication : Application(), ReactApplication {

    companion object {
        private lateinit var application: MainApplication

        fun getApplication(): MainApplication {
            return application
        }
    }

    override val reactHost: ReactHost by lazy {
        getDefaultReactHost(
            context = applicationContext,
            packageList =
                PackageList(this).packages.apply {
                    // Packages that cannot be autolinked yet can be added manually here, for example:
                    // add(MyReactNativePackage())
                },
        )
    }

    override fun onCreate() {
        RNZohoSalesIQ.registerCallbacks(this)

        super.onCreate()
        application = this
        loadReactNative(this)
    }
}
