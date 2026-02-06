import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Todo({todo}) {
    return (
        <Pressable onPress={} style={styles.todo} key={todo}>
            <View>
                <Text>{todo}</Text>
            </View>
        </Pressable>
    );
}


const styles = StyleSheet.create({
    todo: {
        backgroundColor: 'purple',
        padding: 10,
        borderRadius: 10,
        width: '80%',
  }
});