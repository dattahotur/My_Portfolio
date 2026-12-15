# Gargeya Datta Hotur · Developer Portfolio

[Live portfolio](https://myprotfolio-gray-six.vercel.app/) · [Résumé](frontend/public/Datta_Software_Developer_Resume%20%281%29.pdf) · [LinkedIn](https://www.linkedin.com/in/gargeya-datta-hotur-7ab80a322/) · [LeetCode](https://leetcode.com/u/dattahotur/)

I’m a Computer Science Engineering student at Srinivas University, graduating in 2027. I build full-stack applications with React, Node.js and MongoDB. My two connected food apps follow a donation from a restaurant listing surplus food to a driver completing the delivery.

[![Desktop portfolio showing Gargeya Datta Hotur, a project link and a résumé download](docs/images/portfolio.jpg)](https://myprotfolio-gray-six.vercel.app/)

## Featured projects

| [Food Redistribution and Donation Management Platform](https://github.com/dattahotur/ShareMyFood_APP) | [Food Delivery and Logistics Management System](https://github.com/dattahotur/Deliver_My_Food_APP) |
|---|---|
| [![ShareMyFood home page with restaurant search](frontend/public/images/projects_images/sharemyfood.jpeg)](https://github.com/dattahotur/ShareMyFood_APP) | [![Deliver My Food dashboard with earnings and available orders](frontend/public/images/projects_images/deliveryapp.png)](https://github.com/dattahotur/Deliver_My_Food_APP) |
| Restaurants list surplus food and NGOs claim donations. I built the REST APIs and used JWT authentication and role-based permissions to separate what each participant can do. | Delivery partners find orders and update their progress. I connected the driver dashboard to the donation platform through an API gateway so both apps can track the same order. |

## Inside the portfolio

<table>
<tr>
<td width="27%" valign="top">
<img src="docs/images/mobile.jpg" alt="Mobile portfolio with a compact menu, portrait and stacked action buttons" width="100%">
</td>
<td width="73%" valign="top">
<img src="docs/images/terminal.jpg" alt="The interactive terminal showing the output of the skills command" width="100%">
<p><strong>Try the terminal.</strong> Select the orange terminal button and enter <code>help</code>. Run <code>whoami</code>, <code>skills</code>, <code>projects</code> or <code>contact</code> to explore the portfolio.</p>
<p><strong>Explore the projects.</strong> Select a technology such as React.js to highlight related work. Open a project title to see the stack, contributions and implementation challenges.</p>
</td>
</tr>
</table>

## How the contact form works

The React form submits JSON to a Node.js handler. Both handlers validate the fields, check a hidden spam field and use Nodemailer to deliver the message through Gmail. The visitor’s address becomes the reply-to address.

| Environment | Request path | Handler |
|---|---|---|
| Local development | `POST http://localhost:5001/contact` | [Express server](backend/server.js) |
| Vercel production | `POST /api/contact` | [Vercel Function](frontend/api/contact.js) |

The form keeps the draft and offers an email link if delivery cannot be confirmed within 20 seconds. Each server instance allows three attempts per IP address in ten minutes. Counters reset on restart and are independent across instances.

## Run locally

Use Node.js 22.12+ and npm. The React app lives in [frontend](frontend/). The [standalone HTML page](portfolio.html) is a separate version.

```sh
git clone https://github.com/dattahotur/My_Portfolio.git
cd My_Portfolio/frontend
npm ci
npm run dev
```

Open the URL printed by Vite. The portfolio works without email credentials. To test message delivery, open a second terminal in the repository root.

```sh
cd backend
npm ci
```

Create `backend/.env` with your own values. Set `FRONTEND_URL` to the exact origin printed by Vite, without a trailing slash.

```dotenv
PORT=5001
FRONTEND_URL=http://localhost:5173
EMAIL_USER=your-address@gmail.com
EMAIL_PASS=your-google-app-password
```

Run `node server.js` from `backend`. If you change the backend port, set `VITE_API_URL` in `frontend/.env.local` to the matching base URL and restart Vite.

**Keep credentials server-side.** Use a Gmail app password. Never commit a populated environment file or prefix email credentials with `VITE_`.

## Build and deploy

Run these checks from `frontend`.

```sh
npm run lint
npm run build
npm run preview
```

Vite writes the production site to `dist/`. The preview command serves static files only. To run the production contact handler, deploy the project on Vercel with these settings.

| Setting | Value |
|---|---|
| Root directory | `frontend` |
| Framework | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Server environment variables | `EMAIL_USER`, `EMAIL_PASS` |

Deploy again after changing the server variables. The production form uses the same-origin Vercel Function, so it does not require a separate Express deployment.
