# Code Demo: Node, Chat, Email

---

## Repository Split

- `s5066-common`: codecs and SIS client
- `s5066-node`: Spring Boot node
- `s5066-chat`: Spring Boot chat client
- `s5066-email`: Spring Boot email client

---

## Node

- SIS server on port 5066
- Link server on port 5067
- Forwards non-local U_PDUs to peer
- Reassembles D_PDUs

```mermaid
flowchart LR
    Client[SIS Client] --> Node[S5066 Node]
    Node --> Peer[Peer Node]
```

---

## Chat

- Bind SAP 5
- Send line or fragmented line
- Receive and insert into chat server

```mermaid
sequenceDiagram
    participant C as Chat Client
    participant N as Node
    C->>N: send text
    N-->>C: CONFIRMED
```

---

## Email

- Build RFC 5322 message
- Wrap in CFTP
- Gzip and fragment
- Receive and reassemble

```mermaid
flowchart LR
    Sender[Mail Sender] --> Node[Node]
    Node --> Receiver[Mail Receiver]
    Receiver --> SMTP[SMTP Sink]
```

---

## Run Demo

```sh
mvn clean install   # in s5066-common
mvn spring-boot:run # in s5066-node
mvn spring-boot:run # in s5066-chat
mvn spring-boot:run # in s5066-email
```

---

## REST Examples

Chat:

```sh
curl -X POST "http://localhost:8080/api/chat/send?to=1.0.0.2&text=hello"
```

Email:

```sh
curl -X POST "http://localhost:8080/api/mail/send?toNode=1.0.0.2&from=a@x&to=b@x&subject=hi&body=text"
```

---

## Summary

- Node proxies S5066 traffic
- Chat and email use SIS SAPs
- Large messages are fragmented
- Delivery mode is carried end to end
EOF


---

## Application Configuration

| App | Property | Default | Meaning |
| --- | --- | --- | --- |
| Chat | `s5066.node.host` | `localhost` | S5066 node host |
| Chat | `s5066.node.port` | `5066` | S5066 node port |
| Chat | `s5066.chat.default-mode` | empty | Default delivery mode |
| Email | `s5066.node.host` | `localhost` | S5066 node host |
| Email | `s5066.node.port` | `5066` | S5066 node port |
| Email | `s5066.mail.default-mode` | empty | Default delivery mode |
| XMPP | `xmpp.host` | `localhost` | OpenFire host |
| XMPP | `xmpp.port` | `5222` | XMPP port |
| XMPP | `xmpp.domain` | `localhost` | XMPP domain |


---

## Client Responsibilities

- Connect to the SIS port
- Bind a SAP
- Register a receive callback
- Split large messages into fragments
- Reassemble fragments
- Send confirmations when required

```mermaid
flowchart LR
    Connect[Connect] --> Bind[Bind SAP]
    Bind --> Listen[Listen]
    Listen --> Split[Split if needed]
    Split --> Send[Send]
```
