const request = require("supertest");
const { expect } = require("chai");
const {
  baseURL,
  getBookingID,
  authToken,
  getBooking,
  createBooking,
} = require("../config/config");

describe("Create booking and Get booking", () => {
  let token;
  before(async () => {
    const resAuth = await request(baseURL)
      .post(authToken)
      .send({ username: "admin", password: "password123" });

    token = resAuth.body.token;
  });

  it("get all booking id", async () => {
    const resBook = await request(baseURL)
      .get(getBooking)
      .set("Authorization", `Bearer ${token}`);

    // console.log(resBook.body)
    expect(resBook.status).to.equal(200);
  });

  it("create a booking", async () => {
    const resCreate = await request(baseURL)
      .post(createBooking)
      .set("Authorization", `Bearer ${token}`)
      .set("Content-Type", "application/json")
      .set("Accept", "application/json")
      .send({
        firstname: "Alexa",
        lastname: "Bambang",
        totalprice: 590,
        depositpaid: true,
        bookingdates: {
          checkin: "2026-09-09",
          checkout: "2026-09-20",
        },
        additionalneeds: "Breakfast",
      });

    console.log(resCreate.body);
    expect(resCreate.body).to.have.property("bookingid");
    expect(resCreate.body.booking.firstname).equal("Alexa")
    expect(resCreate.body.booking.totalprice).equal(590)

    const bookingID = resCreate.body.bookingid;
    console.log("Booking Id: " + bookingID);

    const get = await request(baseURL)
      .get(getBookingID(bookingID))
      .set("Accept", "application/json");

    console.log(get.body);
  });
});