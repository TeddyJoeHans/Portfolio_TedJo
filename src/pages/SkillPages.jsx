import { Container, Col, Row, Accordion } from "react-bootstrap";

import skilPgBg from "../assets/Rockwell Room.jpg";
const SkillPages = () => {
  return (
    <div className="skillpages">
      <header className="w-100 min-vh-100 d-flex align-items-center" style={{ backgroundImage: `url(${skilPgBg})` }}>
        <Container className="cont-skillpages">
          <Row>
            <Col className="d-flex justify-content-center align-items-center">
              <h3 className="px-5 rounded-5 fs-4 p-2 w-25 text-center">My Skills</h3>
            </Col>
          </Row>
          <Row className="d-flex text-start rounded-5 mt-5 pt-4">
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Accordion Item #1</Accordion.Header>
                <Accordion.Body>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                  laborum.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>Accordion Item #2</Accordion.Header>
                <Accordion.Body>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
                  laborum.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Row>
        </Container>
      </header>
    </div>
  );
};

export default SkillPages;
