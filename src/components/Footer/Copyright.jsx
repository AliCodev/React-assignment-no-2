import { Col, Row, Typography } from "antd";

const { Paragraph } = Typography;

const Copyright = () => {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="bg-dark text-white  py-3 text-center">
        <div className="container-fluid">
          <Row>
            <Col span={24}>
              <Paragraph className="mb-0 text-white">
                &copy; {year}.All rights reserved.
              </Paragraph>
            </Col>
          </Row>
        </div>
      </footer>
    </>
  );
};
export default Copyright;
