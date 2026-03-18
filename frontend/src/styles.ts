import { CSSProperties } from 'react';

export const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  } as CSSProperties,

  section: {
    padding: '80px 20px',
  } as CSSProperties,

  sectionTitle: {
    fontSize: '2.5rem',
    marginBottom: '50px',
    textAlign: 'center' as const,
    color: '#1e3c72',
  } as CSSProperties,

  card: {
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    padding: '20px',
    transition: 'all 0.3s ease',
  } as CSSProperties,

  button: {
    background: '#ff6b35',
    color: 'white',
    padding: '12px 30px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
  } as CSSProperties,
};
