import React from 'react'
import { Row, Col, Card } from 'antd'
import { details } from '../details/detailedCollection'
import Link from 'antd/es/typography/Link'
import { RightOutlined } from '@ant-design/icons'

const Overview = ({ onCardClicked }) => {
  const date = new Date()
  console.log(date)

  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1em 0',
        }}
      >
        <div>
          <h1>Browser Info</h1>
          <p>Understand what information your browser exposes.</p>
        </div>
        <p>Last Scanned: {date.toLocaleString()}</p>
      </div>
      {/* <Row>
        <Col span={24}>
          <Card style={{ width: '100%' }}>
            <Row>
              <Col span={8}>Hello</Col>
              <Col span={16}>
                <Row>
                  <Card>
                    <p>Card content</p>
                  </Card>
                  <Card>
                    <p>Card content</p>
                  </Card>
                  <Card>
                    <p>Card content</p>
                  </Card>
                  <Card>
                    <p>Card content</p>
                  </Card>
                </Row>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row> */}
      <Row
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        {details.map((category, i) => {
          const overviewSignals = category.signals.filter(
            (signal) => signal.showInOverView,
          )

          // console.log(category)

          return (
            <Card
              key={i}
              style={{
                flex: '0 0 calc(25% - 6px)',
                boxSizing: 'border-box',
              }}
            >
              <section style={{ flex: 'calc(100% - 8px) / 4' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignContent: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${category.bgcolor}`,
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      fontSize: '24px',
                      color: `${category.color}`,
                    }}
                  >
                    {category.icon}
                  </span>
                  <h2>{category.title}</h2>
                  <span></span>
                </div>
                <p style={{ fontWeight: '200' }}>{category.description}</p>

                <div>
                  {overviewSignals.map((signal) => (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                        key={signal.id}
                      >
                        <span>
                          <span style={{ padding: '0 8px 0 0' }}>
                            {signal.signalIcon}
                          </span>
                          <span>{signal.label}</span>
                        </span>
                        <strong>{signal.value}</strong>
                      </div>
                      <hr />
                    </>
                  ))}
                </div>
                <div style={{ textAlign: 'center' }}>
                  <a
                    href={`/details/${category.id}`}
                    onClick={(e) => onCardClicked(`/details/${category.id}`)}
                  >
                    View Details <RightOutlined style={{ fontSize: '12px' }} />
                  </a>
                </div>
              </section>
            </Card>
          )
        })}
      </Row>
    </>
  )
}

export default Overview
