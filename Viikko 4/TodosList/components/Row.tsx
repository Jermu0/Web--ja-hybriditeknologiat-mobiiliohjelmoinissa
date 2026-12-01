import { Todo } from "../types/Todos";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";


interface TodoRowProps {
    item: Todo,
    toggleTodo: (id: number, completed: number) => void
}

export default function Row({ item, toggleTodo}: TodoRowProps) {

    return (
        <View style={styles.todoRow}>
            <TouchableOpacity
                style={{flex: 1}}
                onPress={() => toggleTodo(item.id, item.completed)}
                accessibilityRole="button"
                accessibilityLabel={item.completed
                    ? `Mark ${item.text} as incomplete`
                    : `Mark ${item.text} as completed`}
            >
                    <Text style={[
                        styles.todoText,
                        item.completed === 1 && styles.completedText
                    ]}>
                        {item.text}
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
    },
    todoText: {
        flex: 1,
        color: '#000',
    },

    completedText: {
        //textDecorationLine: 'line-through',
        color: '#000'
    }
})