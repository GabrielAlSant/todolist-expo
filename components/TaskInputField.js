import React, { useState } from 'react';
import {
  Platform,
  KeyboardAvoidingView,
  TouchableOpacity,
  View,
  TextInput,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default TaskInputField = (props) => {
  const [task, setTask] = useState({ title: '', date: '' });

  const handleInputChange = (field, value) => {
    setTask((prevTask) => ({
      ...prevTask,
      [field]: value,
    }));
  };

  const handleAddTask = () => {
    props.addTask(task);
    setTask({ title: '', date: '' }); 
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TextInput
        style={styles.inputField}
        value={task.title}
        onChangeText={(text) => handleInputChange('title', text)}
        placeholder={'Digite uma tarefa'}
        placeholderTextColor={'#fff'}
      />

      <TextInput
        style={styles.inputField}
        value={task.date}
        onChangeText={(text) => handleInputChange('date', text)}
        placeholder={'Digite uma Data'}
        placeholderTextColor={'#fff'}
      />

      <TouchableOpacity onPress={handleAddTask}>
        <View style={styles.button}>
          <MaterialIcons name="keyboard-arrow-up" size={24} color="black" />
        </View>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    borderColor: '#fff',
    backgroundColor: '#3E3364',
    borderWidth: 1,
    marginHorizontal: 20,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    position: 'absolute',
    bottom: 20,
  },
  inputField: {
    color: '#fff',
    height: 50,
    flex: 1,
  },
  button: {
    height: 30,
    width: 30,
    borderRadius: 5,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
