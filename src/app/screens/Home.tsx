import { Alert, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import Card from '../../components/card';
import Input from '../../components/input';
import Button from '../../components/button';
import { useState } from 'react';

interface Card {
    image: string,
    text: string
}

export default function Home() {
    const [imageUrl, setImageUrl] = useState<string>('');
    const [cardText, setCardText] = useState<string>('');
    const [cardList, setCardList] = useState<Card[]>([]);

    function sendCard() {
        const newCard: Card = {
            image: imageUrl,
            text: cardText
        }

        setCardList( (prev) => [
                ...cardList,
                newCard
            ]
        )
    }

  return (
    <View style={styles.container}>
        <View  style={{ width: '100%', gap: 20, padding: 20, alignItems: 'center'}}>
            <Input placeholder='Cole o link de uma imagem aqui...' value={imageUrl} onChange={(newText: string) => setImageUrl(newText)} />
            <Input placeholder='Digite um texto aqui...' value={cardText} onChange={(newText: string) => setCardText(newText)} />
            <Button title='Enviar' onPress={sendCard} />
        </View>

        <View style={{ width: '53%', flexWrap: 'wrap', height: '100%', gap: 20, padding: 20, flexDirection: 'row' }}>
            {cardList.length > 0 ?
                cardList.map(card => (
                    <Card image={card.image} text={card.text} />
                ))
            :

            <Text>Nenhum card</Text>
            }
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    padding: 20,
  },
});
