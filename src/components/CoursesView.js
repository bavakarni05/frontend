import React, { useState, useEffect } from 'react';
import { BookOpen, Star, Clock, Users, CheckCircle, Search } from 'lucide-react';
import { api } from '../services/api';

const CoursesView = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [enrolledCourseId, setEnrolledCourseId] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await api.getCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = (courseId) => {
    setEnrolledCourseId(courseId);
    setTimeout(() => {
      setEnrolledCourseId(null);
    }, 4000);
  };

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header & Search */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '40px'
          }}
        >
          <div>
            <div className="hero-pill" style={{ marginBottom: '12px' }}>
              <BookOpen size={14} />
              <span>Protected Access • Course Catalog</span>
            </div>
            <h1 className="section-title">Explore Featured Courses</h1>
            <p className="section-desc">
              Comprehensive learning paths designed to take you from foundational concepts to production mastery.
            </p>
          </div>

          <div className="form-input-wrapper" style={{ width: '280px' }}>
            <Search size={18} className="form-input-icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Global Toast Message */}
        {enrolledCourseId && (
          <div className="success-alert" style={{ marginBottom: '24px', padding: '14px 20px', fontSize: '0.95rem' }}>
            <CheckCircle size={20} />
            <span>Success! You have officially enrolled in this course. Check your student dashboard.</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="error-alert" style={{ marginBottom: '24px' }}>
            <span>{error}</span>
          </div>
        )}

        {/* Skeleton / Loading */}
        {loading ? (
          <div className="cards-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="card" style={{ height: '380px', opacity: 0.6 }}>
                <div className="card-img-wrapper" />
                <div className="card-body">
                  <div style={{ height: '20px', backgroundColor: 'var(--bg-subtle)', borderRadius: '4px', width: '60%', marginBottom: '12px' }} />
                  <div style={{ height: '28px', backgroundColor: 'var(--bg-subtle)', borderRadius: '4px', width: '90%', marginBottom: '16px' }} />
                  <div style={{ height: '60px', backgroundColor: 'var(--bg-subtle)', borderRadius: '4px', width: '100%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="cards-grid">
            {filteredCourses.map((course) => (
              <div key={course.id} className="card">
                <div className="card-img-wrapper">
                  <img src={course.image} alt={course.title} className="card-img" />
                  <span className="card-badge">{course.category}</span>
                </div>

                <div className="card-body">
                  <div className="card-meta">
                    <div className="card-meta-item">
                      <Clock size={14} />
                      <span>{course.duration}</span>
                    </div>
                    <div className="card-meta-item">
                      <Users size={14} />
                      <span>{course.studentsCount} Students</span>
                    </div>
                    <div className="card-meta-item" style={{ color: '#d97706', fontWeight: 600 }}>
                      <Star size={14} fill="#d97706" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  <h3 className="card-title">{course.title}</h3>
                  <p className="card-desc">{course.description}</p>

                  {/* Modules Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                    {course.modules.map((m, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.75rem',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-muted)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-sm)',
                          fontWeight: 500
                        }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="card-footer">
                    <div className="instructor-info">
                      <span>By {course.instructor}</span>
                    </div>
                    
                    <button
                      className={`btn btn-sm ${enrolledCourseId === course.id ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => handleEnroll(course.id)}
                    >
                      {enrolledCourseId === course.id ? (
                        <>
                          <CheckCircle size={14} color="#059669" />
                          Enrolled
                        </>
                      ) : (
                        'Enroll Now'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CoursesView;
