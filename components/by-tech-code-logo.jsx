import React from "react";

const ByTechCode = ({ size = "lg", inline = false }) => {
  const sizeMap = {
    sm: "20px",
    md: "40px",
    lg: "60px",
  };

  const fontSize = sizeMap[size] || "60px";

  // Ajustar borderRadius dinámicamente
  const borderRadiusMap = {
    sm: "6px",
    md: "10px",
    lg: "14px",
  };

  const bubbleRadius = borderRadiusMap[size] || "12px";

  const styles = {
    container: {
      display: inline ? "inline-flex" : "flex",
      justifyContent: inline ? "unset" : "center",
      alignItems: "center",
      fontFamily: "Segoe UI, sans-serif",
      padding: inline ? "0" : "10px",
      textAlign: inline ? "left" : "center",
    },
    textContainer: {
      display: "flex",
      alignItems: "center",
      fontSize: fontSize,
      fontWeight: "bold",
      lineHeight: 1,
    },
    by: {
      color: "#00cfff",
    },
    tech: {
      color: "#045b9f",
      // 🔥 Eliminamos el espacio entre By y Tech
      marginLeft: "0px",
    },
    codeBubble: {
      backgroundColor: "#147ec5",
      color: "white",
      borderRadius: bubbleRadius, // 👈 se ajusta según el tamaño
      padding: "4px 12px",
      marginLeft: "8px",
      display: "flex",
      alignItems: "center",
      fontSize: fontSize,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.textContainer}>
        <span style={styles.by}>By</span>
        <span style={styles.tech}>Tech</span>
        <span style={styles.codeBubble}>CODE</span>
      </div>
    </div>
  );
};

export default ByTechCode;
