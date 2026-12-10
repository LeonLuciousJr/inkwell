# README verification — Lecture 14

A clean-clone, from-scratch verification could not be completed because Docker/PostgreSQL was not available. Client build and component tests were run in the existing checkout, not a clean clone. Database migration, server startup with PostgreSQL, browser flow, and full README validation remain pending. Do not treat this record as a completed clean-install check.

Follow-up: migrations, server tests, client tests, and a desktop browser flow were exercised in the existing checkout with separate local PostgreSQL databases. A clean-clone verification and mobile/tablet WebKit checks remain outstanding; WebKit failed creating a page with `Unknown setting: PushAPIEnabled` on this host.
