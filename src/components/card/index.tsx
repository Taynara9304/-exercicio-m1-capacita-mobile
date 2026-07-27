import { Image } from 'expo-image';
import { View, Text } from 'react-native';
import styles from './style';

interface CardProps {
    image: string,
    text: string
}

function Card( { image, text }: CardProps ) {
    return (
        <View style={styles.container}>
            <Image
                source={image}
                style={styles.image}
            />
            <Text style={styles.text}>{text}</Text>
        </View>
    )
}

export default Card;