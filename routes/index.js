import { Router } from 'express';
import crypto from 'crypto';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

const router = Router();

const commaSeparate = (objData) => {
  let arr = [];
  Object.keys(objData).forEach(key => arr.push(`${key}=${objData[key]}`))

  return arr.reduce((x, s) => x + s + ',', '').slice(0, -1);
}

router.get('/payment-request', (req, res) => {
    // Get CyberSource credentials and URL from environment variables
    const accessKey = process.env.ACCESS_KEY;
    const profileId = process.env.PROFILE_ID;
    const secretKey = process.env.SECRET_KEY;
    const submitUrl = process.env.SUBMIT_URL;
    const billToEmail = process.env.BILL_TO_EMAIL;

    // Prepare form fields
    const params = {
        access_key: accessKey,
        profile_id: profileId,
        transaction_uuid: crypto.randomUUID(),
        signed_field_names: 'access_key,profile_id,transaction_uuid,signed_field_names,unsigned_field_names,signed_date_time,locale,bill_to_address_line1,bill_to_address_city,bill_to_address_country,bill_to_email,bill_to_forename,bill_to_surname,transaction_type,reference_number,amount,currency,merchant_defined_data3,merchant_defined_data4',
        unsigned_field_names: '',
        signed_date_time: new Date().toISOString().slice(0, -5) + 'Z',
        locale: 'en',
        bill_to_address_line1: 'No. 123, Street Name',
        bill_to_address_city: 'Yangon',
        bill_to_address_country: 'MM',
        bill_to_email: billToEmail,
        bill_to_forename: 'John',
        bill_to_surname: 'Doe',
        transaction_type: 'sale',
        reference_number: 'TEST-REF-' + Date.now(),
        amount: '100',
        currency: 'MMK',
        merchant_defined_data3 : '',
        merchant_defined_data4 : ''
    };

    let text = commaSeparate(params);
    let signature = crypto.createHmac('sha256', secretKey).update(text).digest('base64');

    console.log(params);


    // Render the EJS template and pass the form data
    res.render('form', {
      params,
      submitUrl,
      signature
    });
});

export default router;
