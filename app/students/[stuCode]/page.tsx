import React from 'react'

export default function Page ({params}:{params:{stuCode:string}}) {

    const {stuCode} = params;

  return (
    <div>
      <h1 className='text-2xl text-center'> 
        สวัสดี น.ส. รหัส : {stuCode}
      </h1>
      <hr />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores accusantium harum, inventore deleniti, corporis vero ipsum magnam ex praesentium optio ipsam animi! Dolores ea quisquam minus fugiat accusamus unde architecto.
      </p>
    </div>
  )
}
