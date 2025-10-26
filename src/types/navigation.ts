/**
 * Navigation Types
 * Type definitions for React Navigation
 */

import {NavigatorScreenParams} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

// Root Stack Navigator
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  FormBuilder: {formId?: string; isTemplate?: boolean};
  FormFiller: {formId: string; responseId?: string};
  ResponseDetail: {responseId: string; formId: string};
  Camera: {fieldId: string; responseId: string};
  SignatureCapture: {fieldId: string; responseId: string};
  Settings: undefined;
  ProUpgrade: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  Library: undefined;
  Templates: undefined;
  Responses: {formId?: string};
  Settings: undefined;
};

// Screen Props Types
export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
