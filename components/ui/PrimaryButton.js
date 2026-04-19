import { Text, View, Pressable, StyleSheet } from "react-native";
import Colors from "../../constants/color";
function PrimaryButton({ children ,onPress1}) {
 
  return (
    <View style={styles.buttonOuterContainer}>
      <Pressable
        onPress={onPress1}
        android_ripple={{
            color: Colors.primary600
          // color: "#eef10c",
        }}
        style={({pressed}) => pressed ? 
        [styles.pressed,styles.buttonInnerContainer]
        : styles.buttonInnerContainer}
      >
        <Text style={styles.buttonText}>{children}</Text>
      </Pressable>
    </View>
  );
}

export default PrimaryButton;

const styles = StyleSheet.create({
  buttonOuterContainer: {
    borderRadius: 28,
    margin: 4,
    overflow: "hidden",
  },
  buttonInnerContainer: {
    backgroundColor: Colors.primary500,
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
//   FOr IOS
pressed: {
    opacity: 0.75,
}

});
