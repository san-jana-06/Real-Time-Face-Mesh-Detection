//  Insall dependencies
//setup webcam and canvas
// load facemesh
// detect function
// drawing utilities






import React,{useRef} from 'react'; /*Access DOM element */

import * as tf from "@tensorflow/tfjs"; /*use for run AI Model */
import * as facemesh from "@tensorflow-models/facemesh";/*import facemesh and detect 468 landmarks */
import Webcam from "react-webcam"; /*access webcam */
import { drawMesh } from './utilities';

function App() {
  // setup reference
  const webcamRef=useRef(null);
  const canvasRef=useRef(null);
  // load facemesh
  const runFacemesh=async ()=>{
    const net =await facemesh.load({
      inputResolution:{width:640,height:480},scale:0.8
    });
    setInterval(()=>{
      detect(net)
    },100)
  };
  // detect function
  const detect=async(net)=>{
    if(typeof webcamRef.current!=="undefined" 
      && webcamRef.current!== null 
      && webcamRef.current.video.readyState===4)
    {
      // Get video properties
      const video=webcamRef.current.video;
      const videoWidth=webcamRef.current.video.videoWidth;
      const videoHeight=webcamRef.current.video.videoHeight
      // set video width
      webcamRef.current.video.width=videoWidth;
      webcamRef.current.video.height=videoHeight;
      // set canvas width
      canvasRef.current.width=videoWidth;
      canvasRef.current.height=videoHeight;
      // make detection
      const face=await net.estimateFaces(video);
      console.log(face);
      // get canvas context for drawing 
      const ctx=canvasRef.current.getContext("2d");
      drawMesh(face,ctx)
    }
  };
  runFacemesh();

  return (
    <div className="App">
      <Webcam ref={webcamRef} style={
        {
          position:"absolute",
          marginLeft:"auto",
          marginRight:"auto",
          left:0,
          right:0,
          textAlign:"center",
          zIndex:9,
          width:640,
          height:480,
          top:"15%"
        }
      }></Webcam>
      <canvas ref={canvasRef} style={
        {
          position:"absolute",
          marginLeft:"auto",
          marginRight:"auto",
          left:0,
          right:0,
          textAlign:"center",
          zIndex:9,
          width:640,
          height:480,
           top:"15%"
        }
      }></canvas>
    </div>
  );
}

export default App;
