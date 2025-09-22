/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import data from './data.json'
function Body() {

    const [flag, setFlag] = useState([false, false, false, false, false, false, false])

    async function handleInOut(n) {
        const temp = [...flag];
        temp[n] = !temp[n];
        await setFlag(temp)
    }

    return (
        <div className='Body'>
            <h2>Spending - Last 7 days</h2>
            <div className="Body-div1">
                {data.map((item, index) => (
                    <div className="spendings" key={index}>
                        {flag[index] ? <div className='spending-amount'>${item.amount}</div> : null}
                        <span onMouseEnter={() => handleInOut(index)} onMouseLeave={() => handleInOut(index)} style={{ height: item.amount*2 }}></span>
                        <p>{item.day}</p>
                    </div>
                ))}
            </div>
            <hr />
            <div className="Body-div2">
                <div>
                    <p>Total this month</p>
                    <h1>$478.33</h1>
                </div>
                <div>
                    <p>+2.4%</p>
                    <p>from last month</p>
                </div>
            </div>
        </div>
    )
}

export default Body
