import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const Blink = (props: any) => {
    var [showingText, setShowingText] = useState(true);

    useEffect(() => {
        const time = setInterval(() => {
            setShowingText(!showingText);
        }, 1000);

        return () => clearInterval(time);
    });

    if(showingText){
        return (<Text style={style.text}>{props.text}</Text>);
    }
    return null;
}

export default function App ()
{

    return (
        <View style={style.container}>
            <Blink
                text="Vocês tem que ter calma com os professores!"
            />
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
    },
    text: {
        fontSize: 40,
        textAlign: 'center',
        color: 'red'
    }
});