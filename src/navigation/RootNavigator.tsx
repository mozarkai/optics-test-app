import React from 'react';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import HomeStack from './stacks/HomeStack';
import { CARD_SCREEN_COMPONENTS } from '../features/cards/engine/AllCardScreens';
import { RootStackParamList } from './types';

// Each card route is reachable at teststudio://<RouteName>, e.g. teststudio://Card22_S1
const cardScreens = Object.keys(CARD_SCREEN_COMPONENTS).reduce(
  (acc, routeName) => ({ ...acc, [routeName]: routeName }),
  {} as Record<string, string>,
);

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['teststudio://'],
  config: {
    screens: {
      Home: 'Home',
      ...cardScreens,
    },
  },
};

const RootNavigator = () => (
  <NavigationContainer linking={linking}>
    <HomeStack />
  </NavigationContainer>
);

export default RootNavigator;
