import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Images from "../screens/Images";
import Image from "../screens/Image";
import ImageDisplayer from "../screens/Image";
import Videos from "../screens/Videos";
import VideoDisplayer from "../screens/Video";
import Contact from "../screens/Contact";

const Stack = createNativeStackNavigator();

export default function NavApp({HasPermission,contactPermission}) {
    console.log("NavApp Permission:", HasPermission);
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} initialParams={{HasPermission:HasPermission}}/>
        <Stack.Screen name="Images" component={Images} initialParams={{HasPermission:HasPermission}} />
        <Stack.Screen name="Image" component={ImageDisplayer} />
        <Stack.Screen name="Videos" component={Videos}  initialParams={{HasPermission:HasPermission}} />
        <Stack.Screen name="Video" component={VideoDisplayer}  initialParams={{HasPermission:HasPermission}} />
        <Stack.Screen name="Contact" component={Contact}  initialParams={{contactPermission:contactPermission}} />
      
      </Stack.Navigator>
    </NavigationContainer>
  );
}
