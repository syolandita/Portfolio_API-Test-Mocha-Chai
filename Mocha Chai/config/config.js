module.exports = {
baseURL : 'https://restful-booker.herokuapp.com',
authToken : '/auth',
getBooking : '/booking',
createBooking : '/booking',
getBookingID: (id) => '/booking/${id}'
}
