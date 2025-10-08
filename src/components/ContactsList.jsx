import styles from "./ContactsList.module.css"
import ContactsItem from "./ContactsItem.jsx"

function ContactsList({contacts , deleteHandler}) {

  return (
  <div className={styles.container}>
        <h3>Contact List</h3>
        {contacts.length?(
                  <ul className={styles.contacts}>
                  {contacts.map((contact) => (
                    <ContactsItem key={contact.id} data={contact} deleteHandler={deleteHandler}/>
                  ))}
              </ul>
        ):<p className={styles.message}>No contacts yet!</p>}

    </div>
  )
}

export default ContactsList