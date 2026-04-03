//For the assignment, I set the development environment with Java-17 by changing the environment
//variables on my machine.  This allowed me to use the current Gradle file within the project
//Additionally, React Native .71 was not fully compatible with Node.js 22, which created errors
//on my machine which runs Windows.  So I resolved this by installing Node.js 18 using NVM for Windows
//and rebuilt the project.  After these changes, the project built and ran successfully.

import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  NativeModules,
  TextInput,
  Switch,
  DeviceEventEmitter,
  TouchableOpacity,
  FlatList
} from 'react-native';

const { HelloManager } = NativeModules;

export default class App extends Component {
  state = {
    userName: null,
    greetingMessage: null,
    isAdmin: false,
    greetedUsers: []
  }

  updateGreetingMessage = (result) => {
    this.setState({ greetingMessage: result });
  }

  greetUser = () => {
    this.refs.userName.blur();

    HelloManager.greetUser(
      this.state.userName,
      this.state.isAdmin,
      (result) => {
        this.setState(prevState => ({
          greetingMessage: result,
          greetedUsers: [
            ...prevState.greetedUsers,
            {
              id: Date.now().toString(),
              name: prevState.userName,
              isAdmin: prevState.isAdmin
            }
          ],
          userName: null
        }));
      }
    );
  }; 

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>
          Enter User Name
        </Text>
        <TextInput
          ref="userName"
          autoCorrect={false}
          style={styles.inputField}
          placeholder="User Name"
          value={this.state.userName}
          onChangeText={(text) => this.setState({ userName: text }) }
        />
        <Text style={styles.label}>
          Admin
        </Text>
        <Switch
          style={styles.radio}
          onValueChange={
            value => this.setState({ isAdmin: value })
          }
          value={this.state.isAdmin}
        />
       <TouchableOpacity
          disabled={!this.state.userName}
          style={[
            styles.buttonStyle,
            !this.state.userName ? styles.disabled : null
          ]}
          onPress={this.greetUser}
        >
          <Text>Greet</Text>
        </TouchableOpacity>
        <Text style={styles.label}>
          Response:
        </Text>
        <Text style={styles.message}>
          {this.state.greetingMessage}
        </Text>
        <FlatList
          style={{ marginTop: 20, width: '80%' }}
          data={this.state.greetedUsers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 10, borderBottomWidth: 1 }}>
              <Text style={{ fontSize: 18 }}>
                {item.name} - {item.isAdmin ? "Admin" : "User"}
              </Text>
            </View>
          )}
/>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  inputField:{
    padding: 20,
    fontSize: 30,
    width: 200
  },
  label: {
    fontSize: 18,
    marginTop: 18,
    textAlign: 'center',
  },
  radio: {
    marginBottom: 20
  },
  buttonStyle: {
    padding: 20,
    backgroundColor: '#1DA1F2',
    color: '#fff',
    fontSize: 18
  },
  message: {
    fontSize: 22,
    marginLeft: 50,
    marginRight: 50,
  },
  disabled: {
    backgroundColor: '#3C3C3C'
  }
});
