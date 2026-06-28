import { Button, Col, Form, Input, message, Row, Typography } from "antd";
import { useState } from "react";
const { Title } = Typography;
const Register = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const handleRegister = () => {
    setIsProcessing(true);
    setTimeout(() => {
      message.success("A user has been successfully registered.");
      setIsProcessing(false);
    }, 2000);
  };
  return (
    <>
      <main className="auth d-flex align-items-center">
        <div className="container">
          <div className="card p-3">
            <Title className="text-center mb-5" level={1}>
              Register
            </Title>
            <Form layout="vertical">
              <Row>
                <Col span={24}>
                  <Form.Item label="Full Name" required>
                    <Input
                      size="large"
                      type="text"
                      placeholder="Enter your full name"
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Email" required>
                    <Input
                      size="large"
                      type="email"
                      placeholder="Enter your Email"
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Password" required>
                    <Input.Password
                      size="large"
                      placeholder="Enter your password"
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item label="Confirm Password" required>
                    <Input.Password
                      size="large"
                      placeholder="Enter your password again"
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Button
                    type="primary"
                    size="large"
                    block
                    onClick={handleRegister}
                    loading={isProcessing}
                  >
                    Register
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </main>
    </>
  );
};
export default Register;
