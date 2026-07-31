"use client";

export default function Home() {
  const sendMessage = async (event: any) => {
    event.preventDefault();

    const res = await fetch(
      "https://o8vlhaqur8.execute-api.us-east-1.amazonaws.com/dev/contact-us",
      {
        body: JSON.stringify({
          to: event.target.to.value,
          from: event.target.from.value,
          subject: event.target.subject.value,
          message: event.target.message.value,
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      },
    );

    const result = await res.json();
    console.log(result);
  };

  return (
    <div className="page-container">
      <main>
        <h1 className="page-title">Contact us</h1>

        <div className="form-row">
          <form onSubmit={sendMessage}>
            <label htmlFor="to">To: </label>
            <input id="to" name="to" type="text" required />

            <label htmlFor="from">From: </label>
            <input
              id="from"
              name="from"
              type="text"
              autoComplete="from"
              required
            />

            <label htmlFor="subject">Subject: </label>
            <input id="subject" name="subject" type="text" required />

            <label htmlFor="message">Message: </label>
            <input id="message" name="message" type="text" required />
            <button type="submit">Send</button>
          </form>
        </div>
      </main>

      <footer>Powered by Awesomness</footer>

      <style jsx>{`
        input[type="text"],
        select {
          width: 100%;
          padding: 12px 20px;
          margin: 8px 0;
          display: inline-block;
          border: 1px solid #ccc;
          border-radius: 4px;
          box-sizing: border-box;
        }

        button[type="submit"] {
          width: 100%;
          background-color: #04aa6d;
          color: white;
          padding: 14px 20px;
          margin: 8px 0;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        button[type="submit"]:hover {
          background-color: #45a049;
        }

        .page-container {
          min-height: 100vh;
          padding: 0 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        footer {
          width: 100%;
          height: 100px;
          border-top: 1px solid #eaeaea;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .page-title {
          margin: 0;
          line-height: 1.15;
          font-size: 4rem;
          text-align: center;
        }

        .form-row {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 3rem;
        }
      `}</style>
    </div>
  );
}
