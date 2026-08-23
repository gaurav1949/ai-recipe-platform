import React from 'react'
import { Page, View, Text, StyleSheet, Document } from '@react-pdf/renderer'
import { Heading } from 'lucide-react'
const styles = StyleSheet.create({
    page: { padding: 30 },
    section: { marginBottom: 20 },
    heading: { fontSize: 18, marginBottom: 10,fontWeight:'bold'},
    item: { fontSize: 12, marginBottom: 5 }
})
export const PdfDownload = ({ recipe }) => {
    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.section}>
                    <Text style={styles.heading}>{recipe.name}</Text>
                </View>
                <View style={styles.section}>
                    <Text style={styles.heading}>Description</Text>
                    <Text style={styles.item}>{recipe.description}</Text>
                </View>
                <View style={styles.section}>
                    <Text style={styles.heading}>Ingredients</Text>
                    {recipe.ingredients.map((item, i) => (
                        <Text key={i} style={styles.item}>• {item}</Text>
                    ))}
                </View>
                <View style={styles.section}>
                    <Text style={styles.heading}>Instructions</Text>
                    {recipe.instructions.map((item, i) => (
                        <Text key={i} style={styles.item}>{i+1}• {item}</Text>
                    ))}
                </View>
                <View style={styles.section}>
                    <Text style={styles.heading}>Nutrients Information</Text>
                    {Object.entries(recipe.nutrition).map(([key,value])=>(
                         (key==="fat" || key==="protein" || key==="carbs") ? (<Text style={styles.item}>{key} : {value}g</Text>)
                         :(<Text style={styles.item}>{key} : {value}cal</Text>)
                         
                    ))}
                </View>
            </Page>
        </Document>
    )
}

export default PdfDownload