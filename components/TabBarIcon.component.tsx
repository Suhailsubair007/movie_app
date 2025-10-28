import { images } from "@/constants/images";
import { Image, ImageBackground, Text, View } from "react-native";

export const TabBarIcon = ({
  icon,
  label,
  focused,
}: {
  icon: any;
  label: string;
  focused: boolean;
}) => {
  if (focused) {
    return (
      <View className="items-center justify-center mt-3">
        <ImageBackground
          source={images.highlight}
          className="flex flex-row items-center justify-center rounded-full overflow-hidden w-[100px] min-h-16"
        >
          <Image source={icon} tintColor="#151312" className="w-5 h-5" />
          <Text className="text-secondary text-base font-semibold ml-2">
            {label}
          </Text>
        </ImageBackground>
      </View>
    );
  } else {
    return (
      <View className="size-full mt-4 rounded-full items-center justify-center">
        <Image source={icon} tintColor="#A8B5DB" className="size-5" />
      </View>
    );
  }
};
