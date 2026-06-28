import { Col, Row, Typography } from "antd";
const { Title } = Typography;
const Hero = () => {
  return (
    <>
      <main>
        <div className="container">
          <Row>
            <Col>
              <Title level={1}>Contact Page</Title>
              <Title level={2}>Hero section</Title>
            </Col>
          </Row>
        </div>
      </main>
    </>
  );
};
export default Hero;
