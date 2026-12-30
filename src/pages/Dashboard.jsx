import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Form,
  Button,
  Table,
  Alert,
  Offcanvas,
} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

// Sample demonstration records (frontend demo data only — no real verification performed)
const SAMPLE_CERTIFICATES = [
  {
    id: 1,
    studentName: 'Aarav Sharma',
    certificateName: 'Introduction to Machine Learning',
    subject: 'Artificial Intelligence',
    qrStatus: 'Code Detected (Demo)',
    nameMatchStatus: 'Matched (Demo)',
    overallStatus: 'Verified',
  },
  {
    id: 2,
    studentName: 'Priya Nair',
    certificateName: 'Full Stack Web Development',
    subject: 'MERN Stack Lab',
    qrStatus: 'Code Detected (Demo)',
    nameMatchStatus: 'Matched (Demo)',
    overallStatus: 'Verified',
  },
  {
    id: 3,
    studentName: 'Rohan Verma',
    certificateName: 'Python for Data Science',
    subject: 'Data Analytics',
    qrStatus: 'Code Detected (Demo)',
    nameMatchStatus: 'Mismatch Detected',
    overallStatus: 'Name Mismatch',
  },
  {
    id: 4,
    studentName: 'Sneha Kulkarni',
    certificateName: 'Database Management Essentials',
    subject: 'DBMS',
    qrStatus: 'Not Available',
    nameMatchStatus: 'Matched (Demo)',
    overallStatus: 'Manual Review Required',
  },
  {
    id: 5,
    studentName: 'Karthik Reddy',
    certificateName: 'Cloud Foundations Course',
    subject: 'Cloud Computing',
    qrStatus: 'Pending Check',
    nameMatchStatus: 'Pending Check',
    overallStatus: 'Verification Pending',
  },
  {
    id: 6,
    studentName: 'Ananya Deshmukh',
    certificateName: 'Deep Learning Fundamentals',
    subject: 'Neural Networks',
    qrStatus: 'Code Detected (Demo)',
    nameMatchStatus: 'Matched (Demo)',
    overallStatus: 'Verified',
  },
  {
    id: 7,
    studentName: 'Vikram Singh',
    certificateName: 'JavaScript Algorithms Course',
    subject: 'MERN Stack Lab',
    qrStatus: 'Unreadable / Missing',
    nameMatchStatus: 'Partial Match',
    overallStatus: 'Manual Review Required',
  },
  {
    id: 8,
    studentName: 'Meera Iyer',
    certificateName: 'Natural Language Processing Basics',
    subject: 'Artificial Intelligence',
    qrStatus: 'Pending Check',
    nameMatchStatus: 'Pending Check',
    overallStatus: 'Verification Pending',
  },
];

// Reusable summary card component using props
function SummaryCard({ title, count, subtitle, cardClass, valueClass, iconBoxClass, icon }) {
  return (
    <Col md={4}>
      <div className={`summary-card ${cardClass}`}>
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div>
            <div className="summary-label">{title}</div>
            <div className={`summary-value ${valueClass}`}>{count}</div>
          </div>
          <div className={`summary-icon-box ${iconBoxClass}`} aria-hidden="true">
            {icon}
          </div>
        </div>
        <div className="small mt-2" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </div>
      </div>
    </Col>
  );
}

// Map overall status text to custom soft color badges
function getStatusBadge(status) {
  switch (status) {
    case 'Verified':
      return <span className="status-badge status-verified">Verified</span>;
    case 'Name Mismatch':
      return <span className="status-badge status-mismatch">Name Mismatch</span>;
    case 'Verification Pending':
      return <span className="status-badge status-pending">Pending</span>;
    case 'Manual Review Required':
      return <span className="status-badge status-manual">Manual Review</span>;
    default:
      return <span className="status-badge status-pending">{status}</span>;
  }
}

// Shared sidebar content used on desktop and mobile Offcanvas
function SidebarContent({ onLogout, onNavigate }) {
  return (
    <div className="d-flex flex-column h-100">
      <Link to="/" className="sidebar-brand" onClick={onNavigate}>
        <span className="brand-mark" aria-hidden="true">AX</span>
        <span className="d-flex flex-column lh-1">
          <span className="brand-wordmark fs-6">AUTHENTIX</span>
          <span className="brand-subtitle mt-1">Faculty Portal</span>
        </span>
      </Link>

      <nav className="sidebar-nav-section" aria-label="Dashboard navigation">
        <div className="sidebar-section-label">Navigation</div>

        <button
          type="button"
          className="sidebar-nav-item active"
          onClick={onNavigate}
          aria-current="page"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
          </svg>
          <span>Faculty Dashboard</span>
        </button>

        <Link to="/" className="sidebar-nav-item" onClick={onNavigate}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Home</span>
        </Link>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user-card">
          <span className="sidebar-avatar" aria-hidden="true">FM</span>
          <div className="lh-sm overflow-hidden">
            <div className="fw-semibold small text-white text-truncate">Faculty Member</div>
            <div className="small text-truncate" style={{ color: 'rgba(232, 241, 248, 0.65)', fontSize: '0.73rem' }}>
              AI Department
            </div>
          </div>
        </div>

        <button type="button" className="sidebar-logout-btn" onClick={onLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Certificate submission form state
  const [subjectName, setSubjectName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [driveLink, setDriveLink] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [submissionNotice, setSubmissionNotice] = useState(null);

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    document.title = 'Faculty Dashboard | AUTHENTIX';
  }, []);

  // Validate Google Drive submission form
  const validateSubmissionForm = () => {
    const newErrors = {};
    const trimmedSubject = subjectName.trim();
    const trimmedLink = driveLink.trim();

    if (!trimmedSubject) {
      newErrors.subjectName = 'Subject Name is required.';
    }

    if (!trimmedLink) {
      newErrors.driveLink = 'Google Drive Folder Link is required.';
    } else {
      const driveFolderPattern =
        /^https?:\/\/drive\.google\.com\/(drive\/(u\/\d+\/)?folders\/[a-zA-Z0-9_-]+|open\?id=[a-zA-Z0-9_-]+)/i;
      if (!driveFolderPattern.test(trimmedLink)) {
        newErrors.driveLink =
          'Please enter a valid Google Drive folder link (e.g., https://drive.google.com/drive/folders/...).';
      }
    }

    return newErrors;
  };

  const handleSubmission = (event) => {
    event.preventDefault();
    setSubmissionNotice(null);

    const validationErrors = validateSubmissionForm();
    setFormErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmissionNotice({
        subject: subjectName.trim(),
        student: studentName.trim(),
        link: driveLink.trim(),
      });
      setSubjectName('');
      setStudentName('');
      setDriveLink('');
    }
  };

  // Summary counts derived from sample demonstration records
  const totalCount = SAMPLE_CERTIFICATES.length;
  const verifiedCount = SAMPLE_CERTIFICATES.filter(
    (item) => item.overallStatus === 'Verified'
  ).length;
  const reviewCount = SAMPLE_CERTIFICATES.filter(
    (item) =>
      item.overallStatus === 'Manual Review Required' ||
      item.overallStatus === 'Name Mismatch'
  ).length;

  // Filter table records using search text and selected status
  const filteredCertificates = SAMPLE_CERTIFICATES.filter((item) => {
    const matchesStudent = item.studentName
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    const matchesStatus =
      statusFilter === 'All' || item.overallStatus === statusFilter;

    return matchesStudent && matchesStatus;
  });

  const handleLogout = () => {
    setShowMobileMenu(false);
    navigate('/signin');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
  };

  return (
    <div className="dashboard-shell">
      {/* Desktop Sticky Navy Sidebar */}
      <aside className="dashboard-sidebar d-none d-lg-flex">
        <SidebarContent onLogout={handleLogout} onNavigate={() => {}} />
      </aside>

      {/* Mobile / Tablet Offcanvas Sidebar */}
      <Offcanvas
        show={showMobileMenu}
        onHide={() => setShowMobileMenu(false)}
        className="mobile-sidebar-offcanvas d-lg-none"
      >
        <Offcanvas.Header closeButton className="border-bottom border-secondary border-opacity-25 pb-2">
          <Offcanvas.Title className="small text-uppercase fw-bold" style={{ color: '#cbe7e5', letterSpacing: '0.08em' }}>
            Menu
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0 d-flex flex-column">
          <SidebarContent
            onLogout={handleLogout}
            onNavigate={() => setShowMobileMenu(false)}
          />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Workspace */}
      <div className="dashboard-main">
        {/* Top Utility Bar */}
        <header className="dashboard-topbar">
          <div className="d-flex align-items-center gap-3">
            <Button
              variant="outline-secondary"
              size="sm"
              className="d-lg-none d-inline-flex align-items-center justify-content-center"
              onClick={() => setShowMobileMenu(true)}
              aria-label="Open navigation menu"
              style={{ borderColor: 'var(--border-color)', color: 'var(--navy)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </Button>

            <div className="d-flex flex-column lh-sm">
              <span className="fw-bold small" style={{ color: 'var(--navy)' }}>
                AUTHENTIX Administration
              </span>
              <span className="small d-none d-sm-inline" style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                Student Certificate Verification Workspace
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="demo-env-pill">
              <span className="demo-env-dot" aria-hidden="true" />
              <span>Demo Data Mode</span>
            </span>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <div className="dashboard-content">
          {/* Welcome Heading */}
          <div className="dashboard-welcome-bar">
            <div>
              <h1 className="h3 fw-bold mb-1">Welcome, Faculty</h1>
              <p className="mb-0 small" style={{ color: 'var(--text-secondary)' }}>
                Monitor student course certificate statuses, submit Google Drive folders by subject,
                and review records requiring manual attention.
              </p>
            </div>
          </div>

          {/* Summary Cards */}
          <Row className="g-3 mb-4">
            <SummaryCard
              title="Total Certificates"
              count={totalCount}
              subtitle="Sample records currently in table"
              cardClass="summary-card-total"
              valueClass="summary-value-total"
              iconBoxClass="summary-icon-total"
              icon={
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              }
            />
            <SummaryCard
              title="Verified Certificates"
              count={verifiedCount}
              subtitle="Demo entries marked as Verified"
              cardClass="summary-card-verified"
              valueClass="summary-value-verified"
              iconBoxClass="summary-icon-verified"
              icon={
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              }
            />
            <SummaryCard
              title="Requiring Manual Review"
              count={reviewCount}
              subtitle="Name mismatch or manual review"
              cardClass="summary-card-review"
              valueClass="summary-value-review"
              iconBoxClass="summary-icon-review"
              icon={
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              }
            />
          </Row>

          {/* Certificate Submission Card */}
          <div className="submission-card mb-4">
            <div className="submission-card-header">
              <span className="submission-header-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </span>
              <div>
                <h2 className="h6 fw-bold mb-0">Submit Certificate Folder for Verification</h2>
                <div className="small" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  Provide the subject name, optional student name, and Google Drive folder link.
                </div>
              </div>
            </div>

            <div className="p-3 p-md-4">
              {submissionNotice && (
                <Alert
                  variant="info"
                  dismissible
                  onClose={() => setSubmissionNotice(null)}
                  className="small mb-3"
                  style={{
                    backgroundColor: 'var(--pale-blue)',
                    borderColor: '#bcd4e8',
                    color: 'var(--navy)',
                  }}
                >
                  <div className="fw-bold mb-1">Demo Submission Recorded (Frontend Only)</div>
                  <div>
                    <strong>Subject:</strong> {submissionNotice.subject}
                    {submissionNotice.student && (
                      <>
                        {' '}
                        | <strong>Student:</strong> {submissionNotice.student}
                      </>
                    )}
                  </div>
                  <div className="text-break">
                    <strong>Drive Link:</strong> {submissionNotice.link}
                  </div>
                  <div className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                    No Google Drive folder has been scanned and no real verification was performed.
                    Backend integration is planned for the next development phase.
                  </div>
                </Alert>
              )}

              <Form onSubmit={handleSubmission} noValidate>
                <Row className="g-3">
                  <Col md={6}>
                    <Form.Group controlId="subjectNameInput">
                      <Form.Label>
                        Subject Name <span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g., Artificial Intelligence"
                        value={subjectName}
                        onChange={(e) => {
                          setSubjectName(e.target.value);
                          if (formErrors.subjectName) {
                            setFormErrors({ ...formErrors, subjectName: '' });
                          }
                        }}
                        isInvalid={Boolean(formErrors.subjectName)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {formErrors.subjectName}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="studentNameInput">
                      <Form.Label>
                        Student Name{' '}
                        <span className="fw-normal" style={{ color: 'var(--text-secondary)' }}>
                          (Optional)
                        </span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Leave blank if submitting full class folder"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="driveLinkInput">
                      <Form.Label>
                        Google Drive Folder Link <span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="url"
                        placeholder="https://drive.google.com/drive/folders/your-folder-id"
                        value={driveLink}
                        onChange={(e) => {
                          setDriveLink(e.target.value);
                          if (formErrors.driveLink) {
                            setFormErrors({ ...formErrors, driveLink: '' });
                          }
                        }}
                        isInvalid={Boolean(formErrors.driveLink)}
                      />
                      <Form.Control.Feedback type="invalid">
                        {formErrors.driveLink}
                      </Form.Control.Feedback>
                      <Form.Text style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                        Example format: https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOp
                      </Form.Text>
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="pt-1">
                    <Button type="submit" className="btn-teal px-4">
                      Submit for Verification
                    </Button>
                  </Col>
                </Row>
              </Form>
            </div>
          </div>

          {/* Certificate Verification Table Card */}
          <div className="table-card">
            <div className="table-card-header">
              <Row className="align-items-center gy-3">
                <Col xl={5}>
                  <h2 className="h6 fw-bold mb-1">Certificate Verification Records</h2>
                  <div className="small" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                    Demonstration records only &mdash; not real issuer verification results.
                  </div>
                </Col>

                <Col xl={7}>
                  <Row className="g-2 justify-content-xl-end">
                    <Col sm={6} md={5}>
                      <Form.Control
                        type="text"
                        placeholder="Search by student name..."
                        aria-label="Search by student name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </Col>
                    <Col sm={6} md={5}>
                      <Form.Select
                        aria-label="Filter by verification status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                      >
                        <option value="All">All Statuses</option>
                        <option value="Verified">Verified</option>
                        <option value="Name Mismatch">Name Mismatch</option>
                        <option value="Verification Pending">Pending</option>
                        <option value="Manual Review Required">Manual Review</option>
                      </Form.Select>
                    </Col>
                    {(searchQuery || statusFilter !== 'All') && (
                      <Col sm="auto">
                        <Button
                          className="btn-outline-portal w-100"
                          onClick={handleResetFilters}
                        >
                          Reset
                        </Button>
                      </Col>
                    )}
                  </Row>
                </Col>
              </Row>
            </div>

            <div className="table-responsive">
              <Table className="dashboard-table">
                <thead>
                  <tr>
                    <th className="text-center">#</th>
                    <th>Student Name</th>
                    <th>Certificate Name</th>
                    <th>Subject</th>
                    <th>QR / Code Status</th>
                    <th>Name Matching</th>
                    <th className="text-center">Overall Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCertificates.length > 0 ? (
                    filteredCertificates.map((record, index) => (
                      <tr key={record.id}>
                        <td className="text-center fw-semibold" style={{ color: 'var(--text-secondary)' }}>
                          {index + 1}
                        </td>
                        <td className="fw-semibold" style={{ color: 'var(--navy)' }}>
                          {record.studentName}
                        </td>
                        <td>{record.certificateName}</td>
                        <td>
                          <span
                            className="small fw-medium px-2 py-1 rounded"
                            style={{
                              backgroundColor: 'var(--pale-blue)',
                              color: 'var(--navy)',
                              fontSize: '0.78rem',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {record.subject}
                          </span>
                        </td>
                        <td className="small" style={{ color: 'var(--text-secondary)' }}>
                          {record.qrStatus}
                        </td>
                        <td className="small" style={{ color: 'var(--text-secondary)' }}>
                          {record.nameMatchStatus}
                        </td>
                        <td className="text-center">{getStatusBadge(record.overallStatus)}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
                        No matching demonstration records found for your search or filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>

            <div
              className="px-3 px-md-4 py-2 d-flex flex-column flex-sm-row justify-content-between gap-1 small"
              style={{
                backgroundColor: '#f8fbfe',
                borderTop: '1px solid var(--border-color)',
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
              }}
            >
              <span>
                Showing <strong style={{ color: 'var(--navy)' }}>{filteredCertificates.length}</strong> of{' '}
                <strong style={{ color: 'var(--navy)' }}>{totalCount}</strong> sample demonstration records.
              </span>
              <span>Status labels are frontend placeholders and do not confirm issuer authenticity.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
