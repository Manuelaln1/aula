import { ScrollView, StyleSheet} from "react-native";
import Header from "../components/Header";
import OccurrenceCard from "../components/OccurrendCard";
import {colors, spacing} from "../styles/theme"

export default function ListaOcorrenciasScreen(){
    return (
        <ScrollView contentContainerStyle = {styles.container}>
            <Header titulo="Lista de Ocorrencias" subtitulo="Exemplos Iniciais"/>
            <OccurrenceCard 
                titulo="Buraco na rua"
                descricao="Fora encontrado na rua um buraco que poderá causar danos xxxx "
                local="bairros"/>            
            
            <OccurrenceCard 
                titulo="Buraco na rua"
                descricao="Fora encontrado na rua um buraco que poderá causar danos xxxx "
                local="bairros"/>

            <OccurrenceCard 
                titulo="Buraco na rua"
                descricao="Fora encontrado na rua um buraco que poderá causar danos xxxx "
                local="bairros"/>

            <OccurrenceCard 
                titulo="Buraco na rua"
                descricao="Fora encontrado na rua um buraco que poderá causar danos xxxx "
                local="bairros"/>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
    },
});