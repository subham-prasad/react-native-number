import { Text,View,Image,StyleSheet ,Dimensions,useWindowDimensions,
    ScrollView
} from "react-native";
import Title from "../components/ui/Title";
import Colors from "../constants/color";
import PrimaryButton from "../components/ui/PrimaryButton";
function GameOverScreen ({roundsNumber,userNumber,onStartNewGame}) {

const {width,height}=useWindowDimensions();

let imageSize = 300;

if (width<380) {
    imageSize =150

}

if (height<600) {
    imageSize=80

}

const imageStyle  = {
    width: imageSize,
    height: imageSize,
    borderRadius : imageSize/2
}

    return (
        <ScrollView style={styles.screen}>
        <View>
            <Title>Game Over!</Title>
            <View style={[styles.imageContainer,imageStyle]}>
            <Image source={require('../assets/images/success.png')}
            style={styles.image}
            />
            </View>
            <Text style={styles.summaryText}>
                Your Phone needed <Text style={styles.highlight}>
                    {roundsNumber}
                </Text >
                Rounds to guess the number{' '}
                <Text style={styles.highlight}>{userNumber}</Text>
            </Text>
            <PrimaryButton
            onPress1={onStartNewGame}
            >Start New Game </PrimaryButton>
        </View>
        </ScrollView>
    )
}
const deviceWidth = Dimensions.get('window').width;
const deviceHeight = Dimensions.get('window').height;



export default GameOverScreen;

const styles = StyleSheet.create({
imageContainer: {
    borderRadius: 150,
textAlign: 'center',

        alignItems:'center',
    // width: deviceWidth<380 ? 150:300,
    // height: deviceHeight<380 ? 150:300,
    // borderWidth: deviceWidth<380 ? 75:150,
    borderColor: Colors.primary800,
    overflow: 'hidden',
    margin:36
},

screen : {

    flex: 1,
},
image: {
    width: '100%',
    height: '100%',

},
summaryText: {
    fontFamily: 'open-sans',
    fontSize: 24,
    marginVertical: 24
},
highlight: {
    fontFamily: 'open-sans-bold',
    color: Colors.accent500
}
})