/*
  Cities for the "City" dropdown on Join → Step 1.

  Covers every state and union-territory capital, India's major cities and
  well-known college towns. Names follow current official spellings, with the
  older name in brackets where people still commonly use it.

  To maintain: add or remove names below (any order; the list is sorted
  automatically). "Other" is always added at the end of the dropdown.
*/

const LIST = [
  // A
  'Agartala', 'Agra', 'Ahmedabad', 'Ahmednagar', 'Aizawl', 'Ajmer', 'Akola', 'Alappuzha', 'Aligarh', 'Alwar',
  'Amaravati', 'Ambala', 'Amravati', 'Amritsar', 'Anand', 'Anantapur', 'Asansol', 'Ayodhya',
  // B
  'Ballari', 'Bareilly', 'Bathinda', 'Begusarai', 'Belagavi', 'Bengaluru', 'Bhagalpur', 'Bharatpur', 'Bharuch',
  'Bhavnagar', 'Bhilai', 'Bhilwara', 'Bhiwandi', 'Bhopal', 'Bhubaneswar', 'Bikaner', 'Bilaspur', 'Bokaro Steel City',
  'Brahmapur',
  // C
  'Chandigarh', 'Chandrapur', 'Chennai', 'Chhatrapati Sambhajinagar (Aurangabad)', 'Coimbatore', 'Cuttack',
  // D
  'Daman', 'Darbhanga', 'Davanagere', 'Dehradun', 'Delhi', 'Deoghar', 'Dewas', 'Dhanbad', 'Dharamshala', 'Dharwad',
  'Dibrugarh', 'Dindigul', 'Durg', 'Durgapur',
  // E–G
  'Erode', 'Faridabad', 'Firozabad', 'Gandhinagar', 'Gangtok', 'Gaya', 'Ghaziabad', 'Gorakhpur', 'Greater Noida',
  'Guntur', 'Gurugram', 'Guwahati', 'Gwalior',
  // H
  'Haldwani', 'Haridwar', 'Hazaribagh', 'Hisar', 'Hosur', 'Howrah', 'Hubballi', 'Hyderabad',
  // I–J
  'Imphal', 'Indore', 'Itanagar', 'Jabalpur', 'Jaipur', 'Jalandhar', 'Jalgaon', 'Jammu', 'Jamnagar', 'Jamshedpur',
  'Jhansi', 'Jodhpur', 'Jorhat', 'Junagadh',
  // K
  'Kakinada', 'Kalaburagi', 'Kalyan-Dombivli', 'Kanchipuram', 'Kannur', 'Kanpur', 'Karimnagar', 'Karnal', 'Kavaratti',
  'Kharagpur', 'Kochi', 'Kohima', 'Kolhapur', 'Kolkata', 'Kollam', 'Korba', 'Kota', 'Kottayam', 'Kozhikode',
  'Kurnool', 'Kurukshetra',
  // L–M
  'Latur', 'Leh', 'Lucknow', 'Ludhiana', 'Madurai', 'Malappuram', 'Mandi', 'Mangaluru', 'Manipal', 'Mathura',
  'Meerut', 'Mohali', 'Moradabad', 'Mumbai', 'Muzaffarnagar', 'Muzaffarpur', 'Mysuru',
  // N
  'Nagercoil', 'Nagpur', 'Nainital', 'Nanded', 'Nashik', 'Navi Mumbai', 'Nellore', 'New Delhi', 'Noida',
  // P
  'Palakkad', 'Panaji', 'Panchkula', 'Panipat', 'Patiala', 'Patna', 'Pilani', 'Prayagraj', 'Puducherry', 'Pune',
  'Puri', 'Purnia',
  // R
  'Raipur', 'Rajahmundry', 'Rajkot', 'Ranchi', 'Ratlam', 'Rewa', 'Rishikesh', 'Rohtak', 'Roorkee', 'Rourkela',
  // S
  'Sagar', 'Saharanpur', 'Salem', 'Sambalpur', 'Sangli', 'Satna', 'Shillong', 'Shimla', 'Shivamogga', 'Sikar',
  'Silchar', 'Siliguri', 'Silvassa', 'Solan', 'Solapur', 'Sonipat', 'Sri Vijaya Puram (Port Blair)', 'Srinagar',
  'Surat',
  // T
  'Tezpur', 'Thane', 'Thanjavur', 'Thiruvananthapuram', 'Thoothukudi', 'Thrissur', 'Tiruchirappalli', 'Tirunelveli',
  'Tirupati', 'Tiruppur',
  // U–W
  'Udaipur', 'Udupi', 'Ujjain', 'Vadodara', 'Varanasi', 'Vasai-Virar', 'Vellore', 'Vijayawada', 'Visakhapatnam',
  'Warangal',
];

export const CITIES = [...new Set(LIST)].sort((a, b) => a.localeCompare(b, 'en'));
