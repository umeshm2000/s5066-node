# STANAG 5066 Basics

---

## What is STANAG 5066?

- Subnetwork Interface for HF radio
- Connects applications to HF channels
- Provides addressed, prioritized data transfer

---

## SIS: Subnet Interface Sublayer

- Application-facing service
- Binds SAPs (chat, mail, etc.)
- Sends and receives U_PDUs
- Handles delivery modes (ARQ / non-ARQ)

```mermaid
flowchart LR
    App[Application] --> SIS[SIS]
    SIS --> CAS[CAS]
    CAS --> DTS[DTS]
    DTS --> Radio[HF Radio]
```

---

## PDU Layers

| PDU | Layer | Purpose |
| --- | --- | --- |
| S_PDU | SIS | Application data unit |
| C_PDU | CAS | Channel access unit |
| D_PDU | DTS | Over-the-air frame |

```mermaid
graph LR
    SPDU["S_PDU"] --> CPDU["C_PDU"]
    CPDU --> DPDU["D_PDU"]
    DPDU --> Air["HF Air"]
```

---

## Chat (Annex O)

- SAP 5
- Priority 12
- ASCII line + CRLF
- One U_PDU per line

```mermaid
sequenceDiagram
    participant A as Chat Client A
    participant N as Node
    A->>N: S_UNIDATA (SAP 5)
    N-->>A: CONFIRMED
```

---

## Email (Annex V / CFTP)

- SAP 12
- RFC 5322 message
- CFTP mail file
- Gzip compressed
- Fragmented if larger than MTU

```mermaid
flowchart LR
    Mail[RFC 5322] --> CFTP[CFTP File]
    CFTP --> Gzip[Gzip]
    Gzip --> Frag[MailFragment]
    Frag --> SIS[SIS U_PDU]
```

---

## Delivery Modes

ARQ = Automatic Repeat reQuest

- ARQ: reliable, acknowledged
- Non-ARQ: fire and forget
- Confirmation: none / node / client

```mermaid
flowchart LR
    ARQ[ARQ] --> Reliable[Reliable]
    NonARQ[Non-ARQ] --> Fast[Fast]
```
EOF


---

## Delivery Mode Presets

| Preset | Numeric | Meaning |
| --- | --- | --- |
| `arq` | `1,0,0,0,0` | ARQ, no confirmation |
| `arq-node` | `1,1,0,0,0` | ARQ + node confirmation |
| `arq-client` | `1,2,0,0,0` | ARQ + client confirmation |
| `non-arq` | `2,0,1,0,0` | Non-ARQ, as-arrived |
| `non-arq-errors` | `3,0,1,0,0` | Non-ARQ, errored PDUs allowed |

---

## Node Configuration

| Property | Default | Meaning |
| --- | --- | --- |
| `s5066.node.address` | `1.0.0.1` | Node address |
| `s5066.node.sis-port` | `5066` | SIS port |
| `s5066.node.link-port` | `5067` | Link port |
| `s5066.node.peer-host` | empty | Peer host |
| `s5066.node.mtu` | `2048` | Max U_PDU |
| `s5066.node.dpdu-payload` | `1024` | D_PDU payload |


---

## ARQ Confirmation Variants

| Mode | `txMode` | `confirm` | Who confirms | Extra cost |
| --- | --- | --- | --- | --- |
| `arq` | `1` | `0` | Nobody | Lowest |
| `arq-node` | `1` | `1` | Receiving node | Low |
| `arq-client` | `1` | `2` | Receiving client/application | Higher |

All three are reliable. The difference is only who confirms delivery.


---

## Chat: Node A to Node B with Ack

```mermaid
sequenceDiagram
    participant CA as Chat Client A
    participant NA as Node A
    participant NB as Node B
    participant CB as Chat Client B

    CA->>NA: S_UNIDATA (SAP 5, to 1.0.0.2)
    NA->>NB: LinkMessage DATA
    NB->>CB: S_UNIDATA_INDICATION
    CB->>NB: client confirm (if client mode)
    NB->>NA: LinkMessage ACK / client confirm
    NA->>CA: S_UNIDATA_REQUEST_CONFIRM
```

- Sender waits for confirmation when `confirm != 0`.
- Node-to-node: node confirms after link ACK.
- Client-to-client: remote client confirms delivery first.


---

## Chat: Client to Client Example

```mermaid
sequenceDiagram
    participant CA as Chat Client A
    participant NA as Node A
    participant NB as Node B
    participant CB as Chat Client B

    CA->>NA: send "hello" to 1.0.0.2
    NA->>NB: forward U_PDU
    NB->>CB: deliver chat line
    CB->>NB: client accept
    NB->>NA: client confirmation
    NA->>CA: CONFIRMED
```

- Destination is the remote node address.
- Node B delivers to the SAP 5 receiver.
- Confirmation depends on the configured mode.
