import React, { useEffect, useState } from 'react'
import QuestionData from './Questions.json'

const Questions = ({setIsOver,setScore}) => {

  const [data, setdata] = useState(0)


const onClickOption =(optionChoose)=>{
    if(optionChoose === QuestionData[data].answer){
      setScore(prev => prev + 1);
    }

    if(data < QuestionData.length -1){
          setdata(prev => prev + 1)
    }else{
      setIsOver(true)
    }

    }

 



  return (
    <div>

      <h1 className='mt-8'>{QuestionData[data].question}</h1>


      <div className='flex flex-col gap-4 mt-5'>
        {
          QuestionData[data].options.map((option) => {
            return (
              <button key={option} className='text-blue-600 bg-pink-400' onClick={()=>{onClickOption(option)}}>{option}</button>
            )
          })
        }
      </div>

    </div>
  )
}

export default Questions
