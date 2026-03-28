import React, { useEffect } from 'react'
import { useState } from 'react'

const Timer = ({setIsOver}) => {

    const[leftTime,setLeftTime] = useState(10)
    const[displayTime,setDisplayTime] = useState('')

    useEffect(() =>{
       let setIntervalTime =  setInterval(() => {
           setLeftTime((prev) => {
            if(prev <= 0){
                clearInterval(setIntervalTime);
                return 0;
            }
            return prev - 1;
           })
        }, 1000);

        return ()=> {
            clearInterval(setIntervalTime)
        }

    },[])


    useEffect(()=>{
      if(leftTime===0){
          setIsOver(true)
      }
        setDisplayTime(`${Math.floor(leftTime/60).toString().padStart(2,0)} : ${(leftTime%60).toString().padStart(2,0)}`)
    },[leftTime])

  return (
    <div>
      <h1>🕝 Timer  {displayTime} </h1>
    </div>
  )
}

export default Timer
