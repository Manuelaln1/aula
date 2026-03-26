import { View, Text, StyleSheet} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Header from "../components/Header";
import CustomButton from "../components/customButton";
import {colors, spacing, fontSize, radius} from "../styles/theme";

export default function NovaOcorrenciaScreen(){
    return(
        <View style = {styles.container}>
            <Header titulo="Nova Ocorrencia" subtitulo="Nesta tela iremos simular o cadastro"/>
            <View style = {styles.formBox}>
                
                <Text style = {styles.label}>Titulo</Text>
                <View style = {styles.fakeInput}>
                    <Ionicons name= "document-text-outline" size={18} color={colors.textLight}/>
                    <Text style={styles.fakeText}>Buraco na rua</Text>
                </View>

                <Text style = {styles.label}>Titulo</Text>
                <View style = {styles.fakeInput}>
                    <Ionicons name= "document-text-outline" size={18} color={colors.textLight}/>
                    <Text style={styles.fakeText}></Text>
                </View>
            
                <Text style = {styles.label}>Titulo</Text>
                <View style = {styles.fakeInput}>
                    <Ionicons name= "document-text-outline" size={18} color={colors.textLight}/>
                    <Text style={styles.fakeText}>GPS ainda será integrado</Text>
                </View>

                <Text style = {styles.label}>Titulo</Text>
                <View style = {styles.fakeInput}>
                    <Ionicons name= "document-text-outline" size={18} color={colors.textLight}/>
                    <Text style={styles.fakeText}>GPS ainda será integrado</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
        justifyContent: 'flex-start',
    },
    formBox: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.md,
    },
    label: {
        fontSize: fontSize.md,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: spacing.sm,
        marginBottom: spacing.xs,
    },
    fakeInput: {
        backgroundColor: '#eef2ff',
        borderRadius: radius.md,
        padding: spacing.sm + 2,
        flexDirection: 'row',
        alignItems: 'center',
    },
    fakeText: {
        marginLeft: spacing.xs,
        color: colors.textLight,
        fontSize: fontSize.sm,
    },
});