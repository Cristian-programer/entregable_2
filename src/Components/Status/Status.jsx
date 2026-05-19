const Status = ({ status }) => {
  const clase =
    status === 'Alive' ? 'status-dot status-alive' :
    status === 'Dead'  ? 'status-dot status-dead'  :
                         'status-dot status-unknown';

  return <span className={clase}></span>;
};

export default Status;
