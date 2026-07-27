import { View, TextInput } from "react-native";
import styles from "./styles";

interface InputProps {
    placeholder: string,
    value: string,
    onChange?: (newText: string) => void
}

function Input( { placeholder, value, onChange }: InputProps ) {
    return (
        <View style={styles.container}>
            <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={onChange}
                style={styles.input}
            />
        </View>
    )
}

export default Input;