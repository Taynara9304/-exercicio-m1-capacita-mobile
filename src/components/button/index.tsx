import { View, Text, TouchableOpacity } from 'react-native';
import styles from './style';

interface ButtonProps {
    title: string,
    onPress?: () => void
}

function Button({ title, onPress }: ButtonProps) {
    return (
        <View>
            <TouchableOpacity
                style={styles.container}
                onPress={onPress}
            >
                <Text style={styles.text}>{title}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Button;