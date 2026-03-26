import { Touchable, Text, StyleSheet, TouchableOpacity} from "react-native";
import { colors, fontSize, radius, spacing } from "../styles/theme";

type CustomBottunProps = {
    titulo: String;
    onPress: () => void;
}

export default function CustomButton ({titulo, onPress}: CustomBottunProps){
    return(
        <TouchableOpacity style = {styles.botao} onPress ={onPress}>
            <text style = {styles.texto}>(titulo)</text>
        </TouchableOpacity>
    );
}

const styles= StyleSheet.create({
    botao:{
        backgroundColor: colors.primary,
        paddingVertical: spacing.sm +2,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        alignItems: 'center',
        marginTop: spacing.sm,
        width: '100%'
    },

    texto:{
        color: colors.surface,
        fontSize: fontSize.md,
        fontWeight: 'bold'
    }
});