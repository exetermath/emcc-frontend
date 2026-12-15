import React from "react";

import { Box, Typography } from "@material-ui/core";

const PaymentTab = () => {
  return (
    <Box>
      <Typography variant="body1">
        {/* Payment for the 2027 EMCC has not yet opened. An email will be sent to all registered teams and individuals when payment opens. */}
        <a
          href="https://secure.touchnet.com/C25385_ustores/web/store_cat.jsp?STOREID=2&CATID=55"
          target="_blank"
          rel="noopener noreferrer"
        >
          Click here for the payment portal
        </a>
        .
        <br />
        <br />
        The registration fee is $60.00 per team and $20.00 per each additional
        individual.
        <br />
        <br />
        In order for us to identify your order with your registration, 
        <strong> please ensure that the coach's information is accurate.</strong> <br /> <br />
        As long as the correct number of teams/individuals are paid for, the
        registration is good. 
        <br />
        {/* <br /> */}
        {/* After registration closes, you will receive an email
        confirming your payment. */}
      </Typography>{" "}
    </Box>
  );
};

export default PaymentTab;
