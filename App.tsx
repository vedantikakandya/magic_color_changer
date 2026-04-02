import { JSX, useState } from 'react';
import { StatusBar, StyleSheet,Text, View,TouchableOpacity } from 'react-native';

function App():JSX.Element {
  const [randombg,setrandombg]=useState("#ffffff");
  const generateColor=()=>{
    const hexrange="0123456789ABCDEF";
    let color="#"
    for (let index = 0; index < 6; index++) {
      color += hexrange[Math.floor(Math.random()*16)]
       
    }
    setrandombg(color);
  }

  return (
    <>
    <StatusBar backgroundColor={randombg}/>
    <View style={[styles.container,{backgroundColor:randombg}]}>
      <TouchableOpacity onPress={generateColor}>
        <View style={styles.actionBtn}>
          <Text style={styles.actionBtnTxt}>Press Me..</Text>
        </View>
      </TouchableOpacity>
    </View>
    </>
  );
}



const styles = StyleSheet.create({
 container:{
    flex:1,
    alignItems: "center",
    justifyContent: "center"
  },
   actionBtn: {
    borderRadius: 12,
    backgroundColor: "#6A1B4D",
    paddingVertical: 10,
    paddingHorizontal: 40
  },
   actionBtnTxt: {
    fontSize: 24,
    color: "#FFFFFF",
    textTransform: "uppercase"
  }
});

export default App;
