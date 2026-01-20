import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    fontFamily: "Helvetica",
    lineHeight: 1.5,
  },
  header: {
    fontSize: 22,
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 5,
  },
  tagline: {
    fontSize: 12,
    textAlign: "center",
    fontStyle: "italic",
    color: "gray",
    marginBottom: 20,
  },
  info: {
    marginBottom: 10,
  },
  bold: {
    fontWeight: "bold",
  },
  label: {
    marginBottom: 3,
  },
  table: {
    display: "table",
    width: "auto",
    borderWidth: 1,
    borderColor: "#bfbfbf",
    borderStyle: "solid",
    marginTop: 10,
  },
  tableRow: {
    flexDirection: "row",
  },
  tableColHeader: {
    width: "70%",
    backgroundColor: "#eeeeee",
    padding: 6,
    fontWeight: "bold",
    borderRightWidth: 1,
    borderColor: "#bfbfbf",
  },
  tableColHeaderRight: {
    width: "30%",
    backgroundColor: "#eeeeee",
    padding: 6,
    fontWeight: "bold",
  },
  tableCol: {
    width: "70%",
    padding: 6,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: "#bfbfbf",
  },
  tableColRight: {
    width: "30%",
    padding: 6,
    borderTopWidth: 1,
    borderColor: "#bfbfbf",
    textAlign: "right",
  },
  totalRow: {
    backgroundColor: "#eeeeee",
    fontWeight: "bold",
  },
});

const InvoiceDocument = ({ data }) => {
  const {
    date,
    location,
    adults,
    children,
    tourGuide,
    dinner,
    tax,
    subTotal,
    total,
    transport,
    restaurant,
    hotel,
  } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>TRAVELIA BOOKING INVOICE</Text>
        <Text style={styles.tagline}>
          Thank you for choosing TRAVELIA. We make your journey unforgettable!
        </Text>

        <View style={styles.info}>
          <Text style={styles.label}>
            <Text style={styles.bold}>Date: </Text>
            {date}
          </Text>
          <Text style={styles.label}>
            <Text style={styles.bold}>Location: </Text>
            {location}
          </Text>
        </View>

        <View style={styles.table}>
          {/* Header Row */}
          <View style={styles.tableRow}>
            <Text style={styles.tableColHeader}>Item Description</Text>
            <Text style={styles.tableColHeaderRight}>Amount</Text>
          </View>

          {/* Booking Items */}
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Adults</Text>
            <Text style={styles.tableColRight}>{adults}</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Children</Text>
            <Text style={styles.tableColRight}>{children}</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Tour Guide</Text>
            <Text style={styles.tableColRight}>
              {tourGuide.toFixed(2)} RON{" "}
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Dinner</Text>
            <Text style={styles.tableColRight}>{dinner.toFixed(2)} RON</Text>
          </View>

          {/* Optional Add-ons */}
          {transport?.title && (
            <View style={styles.tableRow}>
              <Text style={styles.tableCol}>Transport - {transport.title}</Text>
              <Text style={styles.tableColRight}>
                {transport.cost.toFixed(2)} RON
              </Text>
            </View>
          )}
          {restaurant?.title && (
            <View style={styles.tableRow}>
              <Text style={styles.tableCol}>
                Restaurant - {restaurant.title}
              </Text>
              <Text style={styles.tableColRight}>
                {restaurant.cost.toFixed(2)} RON
              </Text>
            </View>
          )}
          {hotel?.title && (
            <View style={styles.tableRow}>
              <Text style={styles.tableCol}>Hotel - {hotel.title}</Text>
              <Text style={styles.tableColRight}>
                {hotel.cost.toFixed(2)} RON
              </Text>
            </View>
          )}

          {/* Subtotal and Tax */}
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Sub Total</Text>
            <Text style={styles.tableColRight}>{subTotal.toFixed(2)} RON</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>VAT Tax</Text>
            <Text style={styles.tableColRight}>
              {tax ? tax.toFixed(2) : "0.00"} RON
            </Text>
          </View>

          {/* Total */}
          <View style={[styles.tableRow, styles.totalRow]}>
            <Text style={styles.tableCol}>Total Amount</Text>
            <Text style={styles.tableColRight}>{total.toFixed(2)} RON</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default InvoiceDocument;
