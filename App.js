import React, { useState } from 'react';
import { SafeAreaView, View, Text, FlatList, TextInput, Button, Alert, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

/**
 * Internship Performance Tracker - Minimal Expo App
 * - Works with Expo Go
 * - No external native dependencies
 *
 * Features included:
 * - Simple list of interns
 * - Tap an intern to open a quick evaluation form
 * - Save evaluations locally (in-memory) and view history per intern
 *
 * This is meant as a lightweight starter scaffold you can run with `expo start`
 */

const SAMPLE_INTERNS = [
  { id: 'i1', name: 'Bongbong Marcos', role: 'Marketing Intern' },
  { id: 'i2', name: 'Martyn Rumualdez', role: 'Software Intern' },
  { id: 'i3', name: 'Liza Marcos', role: 'Design Intern' },
];

export default function App() {
  const [interns] = useState(SAMPLE_INTERNS);
  const [selected, setSelected] = useState(null);
  const [evaluations, setEvaluations] = useState({}); // { internId: [ { date, rating, notes } ] }

  // form fields
  const [rating, setRating] = useState('');
  const [notes, setNotes] = useState('');

  function openEval(intern) {
    setSelected(intern);
    setRating('');
    setNotes('');
  }

  function saveEval() {
    if (!rating) {
      Alert.alert('Validation', 'Please enter a rating (1-5).');
      return;
    }
    const entry = { date: new Date().toISOString(), rating: rating.trim(), notes: notes.trim() };
    setEvaluations(prev => {
      const arr = prev[selected.id] ? [...prev[selected.id], entry] : [entry];
      return { ...prev, [selected.id]: arr };
    });
    Alert.alert('Saved', 'Evaluation saved.');
    setSelected(null);
  }

  function viewHistory(intern) {
    const hist = evaluations[intern.id] || [];
    if (hist.length === 0) {
      Alert.alert('History', 'No evaluations yet for ' + intern.name);
      return;
    }
    const text = hist.map((h, idx) => `${idx+1}. ${new Date(h.date).toLocaleString()} — Rating: ${h.rating}\n${h.notes}`).join('\n\n');
    Alert.alert(`${intern.name} - History`, text);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Internship Performance Tracker</Text>
        <Text style={styles.subtitle}>Tap an intern to evaluate • Long press to view history</Text>

        <FlatList
          data={interns}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <TouchableOpacity
              onPress={() => openEval(item)}
              onLongPress={() => viewHistory(item)}
              style={styles.card}
            >
              <Text style={styles.internName}>{item.name}</Text>
              <Text style={styles.internRole}>{item.role}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
        />

        {selected && (
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.form}>
            <Text style={styles.formTitle}>Evaluate: {selected.name}</Text>
            <TextInput
              style={styles.input}
              placeholder="Rating (1-5)"
              keyboardType="numeric"
              value={rating}
              onChangeText={setRating}
            />
            <TextInput
              style={[styles.input, { height: 80 }]}
              placeholder="Notes (what they did well / needs improvement)"
              multiline
              value={notes}
              onChangeText={setNotes}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Button title="Save" onPress={saveEval} />
              <Button title="Cancel" onPress={() => setSelected(null)} />
            </View>
          </KeyboardAvoidingView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f7fb' },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 12, color: '#555', marginBottom: 12 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, elevation: 2 },
  internName: { fontSize: 16, fontWeight: '600' },
  internRole: { fontSize: 12, color: '#666' },
  form: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginTop: 12 },
  formTitle: { fontWeight: '700', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 8, marginBottom: 8 }
});