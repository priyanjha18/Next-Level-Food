"use client"
import { useRef,useState } from "react"
import Image from "next/image"
import classes from "./image-picker.module.css"
export default function ImagePicker({label,name}){
    const [pickedImage,setPickedImage]=useState()
    const imagePicker=useRef()
    function handleClick(){
        imagePicker.current.click();

    }
    function handleImageChange(event){
        const file=event.target.files[0]
        if (!file){
            setPickedImage(null)
            return 
        }
        const fileReader=new FileReader()
        fileReader.onload=()=>{
            setPickedImage(fileReader.result)
        }
        fileReader.readAsDataURL(file)


    }
    return <>
    <div className={classes.picker}>
        <label htmlFor="image">{label}</label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {pickedImage ? <Image src={pickedImage} alt="image picked by user" fill></Image> : <p>No image picked</p>}
            </div>
            <input required className={classes.input} onChange={handleImageChange} ref={imagePicker} type="file" id={name} accept="image/png image/jpeg" name={name}></input>
            <button className={classes.button} type="button" onClick={handleClick}>Pick an Image</button>
        </div>
    </div>
    </>
}