document.getElementById('whatsappBtn').addEventListener('click', function() {
    // REEMPLAZA ESTO: Pon el número con código de país (ej: 521234567890)
    const telefono = "04142876375"; 
    
    // Mensaje que recibirá el chico
    const mensaje = encodeURIComponent("¡Hola! Vi tu perfil y me gustaría conocerte.");
    
    // URL de WhatsApp
    const url = `https://wa.me/${telefono}?text=${mensaje}`;
    
    // Abrir en una pestaña nueva
    window.open(url, '_blank');
});