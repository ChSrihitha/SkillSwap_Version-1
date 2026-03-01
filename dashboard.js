async function acceptRequest(requestId) {
  const response = await fetch(`http://localhost:5000/accept-request/${requestId}`, {
    method: "POST"
  });

  const data = await response.json();

  alert("Meeting Link Generated:\n" + data.meetingLink);
}