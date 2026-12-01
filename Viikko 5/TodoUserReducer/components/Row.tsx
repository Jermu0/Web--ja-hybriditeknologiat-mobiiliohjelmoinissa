import { Todo } from "../types/Todos";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";


interface TodoRowProps {
    item: Todo,
    toggleTodo: (id: number) => void
}

export default function Row({ item, toggleTodo}: TodoRowProps) {

    return (
        <View style={styles.todoRow}>
            <TouchableOpacity
                style={{flex: 1}}
                onPress={() => toggleTodo(item.id)}
                accessibilityRole="button"
                accessibilityLabel={item.completed
                    ? `Mark ${item.title} as incomplete`
                    : `Mark ${item.title} as completed`}
            >
                    <Text style={[
                        styles.todoText,
                        item.completed === true && styles.completedText
                    ]}>
                        {item.title}
                    </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    todoRow: {
        flexDirection: 'row',
        padding: 4,
        margin: 4,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    todoText: {
        flex: 1,
        color: '#000',
    },

    completedText: {
        color: '#000',
        textDecorationLine: 'line-through'
    }
})