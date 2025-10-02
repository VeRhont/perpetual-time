function formatPrice(price) {
    return price.toLocaleString('ru-RU');
}


function validatePhone(phone) {
    const cleanedPhone = phone.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(\+7|8)?[489][0-9]{9}$/;
    
    if (!phoneRegex.test(cleanedPhone)) {
        return false;
    }
    
    const length = cleanedPhone.length;
    return (cleanedPhone.startsWith('+7') && length === 12) || 
           (cleanedPhone.startsWith('8') && length === 11);
}