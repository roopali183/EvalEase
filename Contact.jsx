import React from 'react';

const Contact = () => {

    const styles = {
        container: {
            padding: '20px',
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
        },
        header: {
            fontSize: '2rem',
            marginBottom: '20px',
            color: '#2c3e50',
        },
        section: {
            marginBottom: '20px',
            textAlign: 'left',
        },
        sectionTitle: {
            fontSize: '1.5rem',
            marginBottom: '10px',
            color: '#2980b9',
        },
        paragraph: {
            lineHeight: '1.6',
            color: '#34495e',
        },
        list: {
            listStyleType: 'disc',
            marginLeft: '20px',
        },
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Contact Details</h1>
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Contact Detailsn</h2>
                <p style={styles.paragraph}>
                    Roopali Ravasaheb Mane
                </p>
            </div>
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Contact Information</h2>
                <p style={styles.paragraph}>
                    For any inquiries or further information, please use the following contact details:
                </p>
                <ul style={styles.list}>
                    <li style={styles.paragraph}><strong>Address:</strong> Laxmi Nagar Kognoli Ta. Nipani Dist. Belgavi - 591229, Karnataka, India</li>
                    <li style={styles.paragraph}><strong>Phone:</strong> +91-7019832020</li>
                    <li style={styles.paragraph}><strong>Email:</strong> <a href="artwithrupali1111@gmail.com" style={{ color: '#2980b9' }}>artwithrupali1111@gmail.com</a></li>
                </ul>
            </div>
        </div>
    );
}

export default Contact;
