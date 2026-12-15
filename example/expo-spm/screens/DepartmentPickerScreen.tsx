import React, {useCallback, useEffect, useState} from 'react';
import {useNavigation, useRoute, type RouteProp} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ZohoSalesIQ} from '@react-native-zohosalesiq/mobilisten';
import type {SalesIQDepartment} from '@react-native-zohosalesiq/mobilisten-core';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import useTheme from '../theme/useTheme';
import type {RootStackParamList} from '../navigation';
import ScreenScaffold from '../components/ui/ScreenScaffold';
import Card from '../components/ui/Card';
import ListRow from '../components/ui/ListRow';
import StateView from '../components/ui/StateView';
import {AppIcons} from '../components/ui/icons';
import {showToast} from '../components/ui/Toast';
import {setSelectedDepartment} from '../state/selection';

export interface DepartmentPickerParams {
  /** Label shown next to the back chevron (the screen that opened the picker). */
  backLabel?: string;
  /** The currently selected department name, marked with a check. `null` marks "No department". */
  selected?: string | null;
}

type NavProp = NativeStackNavigationProp<RootStackParamList, 'DepartmentPicker'>;
type PickerRoute = RouteProp<RootStackParamList, 'DepartmentPicker'>;

/**
 * Department picker (from getDepartments) — tap records the selection, no drill-in.
 * Uses `Conversation.getDepartments()` (current API) with the raw departments callback
 * as a fallback source of names. "No department" at the top clears the selection.
 */
const DepartmentPickerScreen = () => {
  const {colors} = useTheme();
  const navigation = useNavigation<NavProp>();
  const {params} = useRoute<PickerRoute>();
  const [departments, setDepartments] = useState<SalesIQDepartment[]>([]);
  const [selected, setSelected] = useState<string | null>(
    params?.selected ?? null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    // Fetch the list of support departments configured in your portal.
    ZohoSalesIQ.Conversation.getDepartments()
      .then(list => setDepartments(list))
      .catch(e => setError(e?.message ?? 'Failed to load departments'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const choose = (name: string | null) => {
    setSelected(name);
    // Record the chosen department. The Zylker store passes it as the `departmentName`
    // argument of ZohoSalesIQ.Chat.start(...). With none, SalesIQ routes the chat by itself.
    setSelectedDepartment(name);
    showToast(
      name ? `Department set to ${name}` : 'No department set',
      'success',
    );
    navigation.goBack();
  };

  const checkMark = (
    <MaterialCommunityIcons
      name={AppIcons.check}
      size={18}
      color={colors.primary}
    />
  );

  return (
    <ScreenScaffold
      title="Department"
      subtitle="Route the Zylker store chats to…"
      backLabel={params?.backLabel ?? 'Core'}>
      <Card>
        <StateView
          loading={loading}
          error={error}
          empty={departments.length === 0}
          onRetry={load}
          skeletonRows={4}
          emptyIcon="department"
          emptyTitle="No departments"
          emptySubtitle="Sign in with real keys to list departments">
          <ListRow
            title="No department"
            subtitle="SalesIQ routes the chat"
            trailing={selected === null ? checkMark : undefined}
            onPress={() => choose(null)}
          />
          {departments.map((department, index) => {
            const name = department.name ?? department.id ?? `Dept ${index + 1}`;
            const online = department.available ?? false;
            return (
              <ListRow
                key={department.id ?? name}
                title={name}
                subtitle={online ? 'Online' : 'Offline'}
                trailing={name === selected ? checkMark : undefined}
                onPress={() => choose(name)}
              />
            );
          })}
        </StateView>
      </Card>
    </ScreenScaffold>
  );
};

export default DepartmentPickerScreen;
