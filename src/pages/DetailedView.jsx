import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { details } from '../details/detailedCollection'
import { Button, Card } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'

const DetailedView = () => {
  const { id } = useParams()
  const detail = details.find((item) => item.id === id)
  console.log('detail', detail.signals)

  const navigate = useNavigate()
  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1em',
        }}
      >
        <div>
          <h1>{detail.title}</h1>
          <p>{detail.description}</p>
        </div>
        <Button onClick={() => navigate('/')}>
          <ArrowLeftOutlined /> Back
        </Button>
      </div>
      <Card>
        {detail.signals.map((value) => (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
              }}
              key={value.id}
            >
              <span>
                <span style={{ padding: '0 8px 0 0' }}>{value.signalIcon}</span>
                <span>{value.label}</span>
              </span>
              <strong>{value.value}</strong>
            </div>
            <hr />
          </>
        ))}
      </Card>
    </>
  )
}

export default DetailedView
