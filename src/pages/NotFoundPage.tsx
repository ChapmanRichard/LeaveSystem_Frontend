import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';

export const NotFoundPage = (): JSX.Element => {
  return (
    <Result
      status="404"
      title="404"
      subTitle="The page you are looking for does not exist."
      extra={
        <Button type="primary">
          <Link to="/ui-kit">Back to UI Kit</Link>
        </Button>
      }
    />
  );
};