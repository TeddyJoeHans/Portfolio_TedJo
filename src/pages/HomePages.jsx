// format import react-bootstrap
import { Container, Row, Col, Card, Badge, Button, Form, Modal, ButtonGroup, OverlayTrigger, Tooltip, ProgressBar } from "react-bootstrap";
// end format import react-bootstrap
// import homePgBg from "../assets/Digital Numberic Wallp.jpg";
// import FotoHero from "../assets/at site.jpg";
import fotoKantor from "../assets/My Office.jpg";

import { strong, kategori, Initial_SKILL } from "../data/index.js";
// import { LuFactory } from "react-icons";
// import { redirect } from "react-router-dom";

import { useState, useMemo } from "react";
// edit gambar dari "https://squoosh.app"
// buat gelombang dari "getwaves.io"
// buat blur dari "https://cssmash.com/css-blur-generator/"
// buat background dari "https://www.toptal.com/designers/subtlepatterns/"
// edit gambar ke svg dari "https://www.pngtosvg.com/"
// icon dari "https://www.flaticon.com/"

// Group Freeze 1
// const HomePages = () => {
//   const [filterCategory, setFilterCategory] = useState("All");
//   const getBarVariant = (id) => {
//     if (id === 1) return "info";
//     if (id === 2) return "warning";
//     if (id === 3) return "success";
//     if (id === 4) return "primary";
//     return "danger";
//   };
// Group Freeze 1
const HomePages = () => {
  const showAdjustBtn = 0;
  const [skills, setSkills] = useState(Initial_SKILL);
  const [filterCategory, setFilterCategory] = useState("All");

  // State Modal Tambah Skill
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSkill, setNewSkill] = useState({
    nama: "",
    kategori: "PLC & SCADA",
    skor: 8.5,
    icon: "bi bi-cpu-fill",
    deskripsi: "",
  });

  // Filter skill berdasarkan kategori yang dipilih
  const filteredSkills = useMemo(() => {
    if (filterCategory === "All") return skills;
    return skills.filter((item) => item.kategori === filterCategory);
  }, [skills, filterCategory]);

  // Kalkulasi statistik otomatis untuk 3 kartu atas
  const stats = useMemo(() => {
    const total = skills.length;
    const avg = total ? (skills.reduce((acc, cur) => acc + Number(cur.skor), 0) / total).toFixed(1) : "0.0";
    const topSkill = [...skills].sort((a, b) => Number(b.skor) - Number(a.skor))[0];
    return { total, avg, topSkill };
  }, [skills]);

  // Fungsi penyesuaian skor interaktif (+/- 0.1)
  const handleAdjustScore = (id, delta) => {
    setSkills((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextScore = Math.min(10, Math.max(0, Number((Number(item.skor) + delta).toFixed(1))));
        return { ...item, skor: nextScore };
      }),
    );
  };

  // Simpan skill baru dari Modal
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.nama.trim()) return;

    const created = {
      id: Date.now(),
      nama: newSkill.nama.trim(),
      kategori: newSkill.kategori,
      skor: Math.min(10, Math.max(0, Number(newSkill.skor) || 0)),
      icon: newSkill.icon,
      deskripsi: newSkill.deskripsi.trim() || "Siemens, Schneider, Allen-Bradley.",
    };

    setSkills((prev) => [...prev, created]);
    setNewSkill({
      nama: "",
      kategori: "PLC & SCADA",
      skor: 8.5,
      icon: "bi bi-cpu-fill",
      deskripsi: "",
    });
    setShowAddModal(false);
  };

  const getBarVariant = (id) => {
    const variants = ["info", "success", "primary", "warning", "danger"];
    return variants[(id - 1) % variants.length];
  };
  return (
    //   Script Lama

    //     <div className="w-100 homepages">
    //       <header className="mb-4">
    //         {/* *********************************************Header Pahlawan************************************** */}

    //         <div className="pembungkus-pahlawan position-relative overflow-hidden" style={{ backgroundImage: `url(${fotoKantor})` }}>
    //           <div className="pahlawan position-relative ">
    //             <div className="crop-pat position-absolute"></div>
    //             <div className="judul-pahlawan position-absolute">
    //               <h3 className="pb-2 text-white fw-bold">Hello</h3>
    //               <p className="pb-2 text-white fw-semibold fs-5">
    //                 I am a <span>Senior Automation Engineer</span>
    //               </p>
    //               <p className="mb-0 text-white">
    //                 A highly experienced Automation and Control Systems professional with over 20 years of experience in industrial automation and control systems. Successfully involved in nearly 100 automation and control system projects
    //                 across both domestic and international markets. Possesses extensive hands-on expertise in PLC and SCADA programming, system integration, and industrial control solutions. Strong knowledge and capabilities in both Information
    //                 Technology (IT) and Operational Technology (OT), with the ability to bridge the gap between IT and OT environments and drive industrial digital transformation.
    //               </p>
    //             </div>
    //           </div>
    //         </div>
    //         {/* *********************************************Header Bottom************************************** */}
    //         {/* <div className="position-relative bottom-header w-100 "> */}
    //         <div className="bottom-header d-flex align-items-center justify-content-center w-100 ">
    //           {/* <Container className="position-absolute cont-home-2 p-2 w-100"> */}
    //           <Container className="cont-home-2 p-2 ">
    //             {/* <Row className="position-absolute bottom-header-box d-flex ps-1 pe-1 gap-2"> */}
    //             <Row className="d-flex bottom-header-box align-items-top text-center gap-3">
    //               {strong.map((item) => {
    //                 return (
    //                   <Col key={item.id} className="border border-info rounded-5 d-flex flex-column align-items-center gap-3 p-4">
    //                     {/* // <Col key={item.id} className="d-flex flex-column  gap-1 p-4"> */}
    //                     <h2>
    //                       {/* <h1 className="d-flex flex-row"> */}
    //                       {item.value}
    //                       {/* <span className="justify-content-center ps-2 gap-1">{item.description}</span> */}
    //                       {/* </h1> */}
    //                       <p>{item.description}</p>
    //                     </h2>
    //                   </Col>
    //                 );
    //               })}
    //             </Row>
    //           </Container>
    //         </div>
    //       </header>
    // Script Lama
    <div className="w-100 homepages">
      <header className="mb-0">
        {/* *********************************************Header Pahlawan************************************** */}
        <div className="pembungkus-pahlawan position-relative overflow-hidden d-flex align-items-center" style={{ backgroundImage: `url(${fotoKantor})` }}>
          {/* Overlay gelap tipis untuk mobile & polygon biru untuk desktop */}
          <div className="crop-pat"></div>

          <Container className="pahlawan position-relative">
            <Row className="justify-content-lg-end align-items-center">
              <Col xs={12} md={10} lg={6} className="judul-pahlawan">
                <h3 className="pb-2 text-white fw-bold">Hello</h3>
                <p className="pb-2 text-white fw-semibold fs-5">
                  I am a <span>Senior Automation Engineer</span>
                </p>
                <p className="mb-0 text-white hero-desc">
                  A highly experienced Automation and Control Systems professional with over 20 years of experience in industrial automation and control systems. Successfully involved in nearly 100 automation and control system projects
                  across both domestic and international markets. Possesses extensive hands-on expertise in PLC and SCADA programming, system integration, and industrial control solutions. Strong knowledge and capabilities in both
                  Information Technology (IT) and Operational Technology (OT), with the ability to bridge the gap between IT and OT environments and drive industrial digital transformation.
                </p>
              </Col>
            </Row>
          </Container>
        </div>

        {/* *********************************************Header Bottom************************************** */}
        <div className="bottom-header d-flex align-items-center justify-content-center w-100 py-4">
          <Container className="cont-home-2">
            <Row className="g-3 bottom-header-box">
              {strong.map((item) => (
                <Col key={item.id} xs={12} sm={6} lg={3}>
                  <div className="stat-highlight-card border border-info rounded-4 d-flex flex-column justify-content-start h-100 p-4">
                    <h2 className="mb-2 fw-bold">{item.value}</h2>
                    <p className="mb-0">{item.description}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </div>
      </header>

      {/* =======================================[ SECTION SKILLS ]======================================= */}
      <section className="skills-section py-5">
        <Container style={{ maxWidth: "1080px" }}>
          {/* HEADER SECTION */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <div>
              <Badge bg="warning" text="dark" className="skill-badge-pill px-3 py-2 mb-2 rounded-pill fw-semibold">
                <i className="bi bi-bar-chart-steps me-2 text-primary"></i>
                Competency & Skill Matrix
              </Badge>
              <h2 className="fw-bold text-dark mb-1 section-title">Skills Proficiency</h2>
              <p className="text-muted mb-0">Industrial automation & IT/OT competency overview (Scale 0 – 10)</p>
            </div>
            {showAdjustBtn !== 0 && (
              <Button variant="dark" onClick={() => setShowAddModal(true)} className="btn-add-skill px-4 py-2 rounded-3 fw-semibold d-inline-flex align-items-center gap-2 align-self-start align-self-md-auto">
                <i className="bi bi-plus-lg text-warning"></i>
                Tambah Skill
              </Button>
            )}
          </div>

          {/* 3 KARTU STATISTIK RINGKASAN */}
          <Row className="g-3 mb-4">
            <Col xs={12} md={4}>
              <Card className="stat-card h-100 border-0">
                <Card.Body className="d-flex align-items-center gap-3 p-4">
                  <div className="icon-box indigo-box">
                    <i className="bi bi-layers-half"></i>
                  </div>
                  <div>
                    <div className="text-muted small fw-medium">Total Kompetensi</div>
                    <div className="fs-4 fw-bold text-dark">{stats.total} Skills</div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4}>
              <Card className="stat-card h-100 border-0">
                <Card.Body className="d-flex align-items-center gap-3 p-4">
                  <div className="icon-box emerald-box">
                    <i className="bi bi-speedometer2"></i>
                  </div>
                  <div>
                    <div className="text-muted small fw-medium">Rata-Rata Rating</div>
                    <div className="fs-4 fw-bold text-dark">
                      {stats.avg} <span className="fs-6 text-muted fw-normal">/ 10</span>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} md={4}>
              <Card className="stat-card h-100 border-0">
                <Card.Body className="d-flex align-items-center gap-3 p-4">
                  <div className="icon-box amber-box">
                    <i className="bi bi-award"></i>
                  </div>
                  <div className="text-truncate">
                    <div className="text-muted small fw-medium">Skor Tertinggi</div>
                    <div className="fs-5 fw-bold text-dark text-truncate">{stats.topSkill ? `${stats.topSkill.nama} (${Number(stats.topSkill.skor).toFixed(1)})` : "-"}</div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* PANEL UTAMA DAFTAR SKILL */}
          <Card className="main-matrix-card border-0">
            <Card.Body className="p-4 p-md-5">
              {/* Baris Judul Panel & Filter Kategori */}
              <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 pb-4 mb-4 border-bottom">
                <div>
                  <h5 className="fw-bold text-dark mb-1 tracking-wide">CORE & TECHNICAL COMPETENCIES</h5>
                  {showAdjustBtn !== 0 && <small className="text-muted">Arahkan kursor ke kartu atau gunakan tombol +/- untuk simulasi skor</small>}
                </div>

                <div className="filter-scroll-wrapper">
                  <ButtonGroup size="sm" className="category-btn-group">
                    {kategori.map((cat) => (
                      <Button
                        key={cat}
                        variant={filterCategory === cat ? "dark" : "light"}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-3 py-2 fw-medium rounded-pill border-0 ${filterCategory === cat ? "active-pill" : "text-muted"}`}
                      >
                        {cat}
                      </Button>
                    ))}
                  </ButtonGroup>
                </div>
              </div>

              {/* Grid Responsif 2 Kolom (Desktop) & 1 Kolom (Mobile) */}
              <Row className="g-4">
                {filteredSkills.map((ski) => (
                  <Col xs={12} lg={6} key={ski.id}>
                    <div className="skill-item-card p-3 p-sm-4 h-100 d-flex flex-column justify-content-between">
                      <div className="d-flex align-items-start gap-3 mb-3">
                        <div className="skill-item-icon flex-shrink-0">
                          <i className={ski.icon}></i>
                        </div>

                        <div className="flex-grow-1 min-w-0">
                          <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                            <h6 className="fw-bold text-dark mb-0">{ski.nama}</h6>
                            <span className="score-pill flex-shrink-0">{Number(ski.skor).toFixed(1)} / 10</span>
                          </div>
                          <p className="small text-muted mb-0">{ski.deskripsi}</p>
                        </div>
                      </div>

                      {/* Progress Bar & Kontrol +/- */}
                      <div className="d-flex align-items-center gap-3 mt-2">
                        <div className="flex-grow-1">
                          <ProgressBar now={Number(ski.skor)} min={0} max={10} variant={getBarVariant(ski.id)} className="custom-progress-bar" />
                        </div>
                        {showAdjustBtn !== 0 && (
                          <div className="score-controls d-flex align-items-center gap-1">
                            <OverlayTrigger placement="top" overlay={<Tooltip>Kurangi 0.1</Tooltip>}>
                              <button type="button" className="btn-adjust" onClick={() => handleAdjustScore(ski.id, -0.1)} aria-label="Kurangi skor">
                                −
                              </button>
                            </OverlayTrigger>
                            <OverlayTrigger placement="top" overlay={<Tooltip>Tambah 0.1</Tooltip>}>
                              <button type="button" className="btn-adjust" onClick={() => handleAdjustScore(ski.id, 0.1)} aria-label="Tambah skor">
                                +
                              </button>
                            </OverlayTrigger>
                          </div>
                        )}
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Container>

        {/* MODAL TAMBAH SKILL */}
        <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered>
          <Modal.Header closeButton className="border-0 pb-0">
            <Modal.Title className="fw-bold fs-5">Tambah Kompetensi Baru</Modal.Title>
          </Modal.Header>
          <Form onSubmit={handleAddSkill}>
            <Modal.Body className="d-flex flex-column gap-3">
              <Form.Group>
                <Form.Label className="small fw-semibold">Nama Kompetensi / Skill</Form.Label>
                <Form.Control type="text" placeholder="Contoh: Boiler Control & Burner Management" value={newSkill.nama} onChange={(e) => setNewSkill({ ...newSkill, nama: e.target.value })} required />
              </Form.Group>

              <Row className="g-2">
                <Col sm={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Kategori</Form.Label>
                    <Form.Select value={newSkill.kategori} onChange={(e) => setNewSkill({ ...newSkill, kategori: e.target.value })}>
                      {kategori
                        .filter((c) => c !== "All")
                        .map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group>
                    <Form.Label className="small fw-semibold">Skor (0 – 10)</Form.Label>
                    <Form.Control type="number" step="0.1" min="0" max="10" value={newSkill.skor} onChange={(e) => setNewSkill({ ...newSkill, skor: e.target.value })} />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group>
                <Form.Label className="small fw-semibold">Deskripsi & Platform</Form.Label>
                <Form.Control type="text" placeholder="Contoh: Siemens S7-1500, Allen-Bradley, ISA-18.2" value={newSkill.deskripsi} onChange={(e) => setNewSkill({ ...newSkill, deskripsi: e.target.value })} />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer className="border-0 pt-0">
              <Button variant="light" onClick={() => setShowAddModal(false)}>
                Batal
              </Button>
              <Button variant="dark" type="submit">
                Simpan Skill
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </section>
      {/* Group Freeze 1=======================================[ SECTION SKILLS]=======================================  */}
    </div>
  );
};

export default HomePages;

//  ===============Contoh Icon dari React-Icon====================
//      <Container className="cont-home-2">
//         <div className="d-flex justify-content-center">
//           <h1 className="text-info w-50 fs-5 text-center mt-5 border border-info rounded-5 p-2">Experience</h1>
//         </div>
//         <Row>
//           <Col>
//             <LuFactory size={48} style={{ color: "red" }} />
//           </Col>
//           <Col></Col>
//         </Row>
//      </Container>
//  ===============Contoh Icon dari React-Icon====================
