import React from "react";
import { Container, Row, Col, Button, Card, Navbar, Nav } from "react-bootstrap";

function App() {
  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <Navbar bg="light" expand="lg" fixed="top" className="shadow-sm">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold fs-4 text-primary">
            VIDA
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#testimonials">Testimonials</Nav.Link>
              <Button variant="primary" className="ms-3 px-4">
                Get Started
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ---------- HERO SECTION ---------- */}
      <section
        className="d-flex align-items-center text-center bg-light"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e8f1ff, #f5f9ff)",
        }}
      >
        <Container>
          <h1 className="display-4 fw-bold text-primary">
            Protect What Matters Most
          </h1>
          <p className="lead text-secondary mb-4">
            Smart insurance and financial solutions designed for your future.
          </p>
          <Button variant="primary" size="lg" className="px-5">
            Explore Plans
          </Button>
        </Container>
      </section>

      {/* ---------- ABOUT / FEATURES ---------- */}
      <section id="about" className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <h2 className="fw-bold">Why Choose VIDA?</h2>
            <p className="text-muted">
              We make insurance simple, transparent, and personalized.
            </p>
          </Row>
          <Row>
            {[
              {
                title: "Trusted Advisors",
                text: "Experienced experts ready to guide you at every step.",
              },
              {
                title: "Tailored Plans",
                text: "Customized solutions to fit your life and goals.",
              },
              {
                title: "Fast Support",
                text: "24/7 customer service that really listens.",
              },
            ].map((feature, i) => (
              <Col md={4} key={i} className="mb-4">
                <Card className="border-0 shadow-sm h-100">
                  <Card.Body>
                    <h5 className="fw-bold text-primary">{feature.title}</h5>
                    <p className="text-muted">{feature.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <h2 className="fw-bold">Our Plans</h2>
            <p className="text-muted">
              Choose a plan that aligns with your lifestyle.
            </p>
          </Row>
          <Row>
            {[
              {
                title: "Life Insurance",
                desc: "Secure your loved ones with flexible coverage options.",
              },
              {
                title: "Health Protection",
                desc: "Stay protected with comprehensive health plans.",
              },
              {
                title: "Retirement Savings",
                desc: "Build a future you can count on with smart investments.",
              },
            ].map((plan, i) => (
              <Col md={4} key={i} className="mb-4">
                <Card className="border-0 shadow h-100 text-center">
                  <Card.Body>
                    <h5 className="fw-bold text-primary">{plan.title}</h5>
                    <p className="text-muted">{plan.desc}</p>
                    <Button variant="outline-primary">Learn More</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section id="testimonials" className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <h2 className="fw-bold">What Our Customers Say</h2>
            <p className="text-muted">Real stories from real people.</p>
          </Row>
          <Row>
            {[
              {
                name: "Aarav Patel",
                text: "VIDA helped me secure my family's future effortlessly.",
              },
              {
                name: "Neha Sharma",
                text: "Excellent support and easy-to-understand policies!",
              },
              {
                name: "Rahul Mehta",
                text: "I found the perfect plan for my retirement goals.",
              },
            ].map((review, i) => (
              <Col md={4} key={i}>
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Body>
                    <p className="text-muted fst-italic">"{review.text}"</p>
                    <h6 className="fw-bold text-primary mt-3">{review.name}</h6>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------- CTA SECTION ---------- */}
      <section
        className="py-5 text-center text-white"
        style={{ background: "linear-gradient(135deg, #007bff, #0056b3)" }}
      >
        <Container>
          <h2 className="fw-bold mb-3">Ready to Secure Your Future?</h2>
          <p className="mb-4">
            Talk to our expert advisors and discover the plan that’s right for you.
          </p>
          <Button variant="light" size="lg">
            Get a Free Consultation
          </Button>
        </Container>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="py-4 bg-dark text-white text-center">
        <Container>
          <p className="mb-0">
            © {new Date().getFullYear()} VIDA World. All rights reserved.
          </p>
        </Container>
      </footer>
    </>
  );
}

export default App;
